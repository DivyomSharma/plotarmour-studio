# PlotArmour Studio — In-App Admin Console Spec

> Status: proposed. Replaces the demo admin (`/admin/*`) with a real,
> authenticated console over the live Supabase data. Saved 2026-08-14.

## 1. Why

Every form on the site writes to Supabase, but there is **no way to read or act on
that data inside the app**. Today:

- `internship_applications`, `internship_agreements`, `internship_completions`,
  `waitlist_registrations`, `contact_submissions`, `newsletter_subscribers` are all
  **anon-insert-only** (no select policy) — correct and secure, but opaque.
- `/admin/*` is a **demo**: [`AuthContext`](../src/auth/AuthContext.tsx) is a
  localStorage role toggle (explicitly "NOT security"), and the five admin views
  ([`AdminApplications`](../src/views/admin/AdminApplications.tsx) etc.) render
  **static mock data** from `src/content/workspace.ts`.

So the only real review surface is the Supabase dashboard, and approving an
application means hand-editing a `status` cell. This spec makes the console real.

## 2. Non-negotiables

1. **Server-side authorization.** The anon key must never gain `select`/`update` on
   these tables. Reads and writes for admins go through **authenticated RLS** scoped
   to admins, or through **edge functions using the service role** — never the
   service-role key in the browser.
2. **No new public exposure.** Applicant PII (emails, phones, signed agreements)
   stays unreadable to anonymous visitors. RLS is the boundary, not the UI.
3. **Every state change is attributable.** Who approved, when, and the prior state
   are recorded (`decided_by`, `decided_at`).
4. **The existing insert paths keep working unchanged.** Public forms still write
   with the anon key.

## 3. Authentication

Replace the demo `AuthContext` with **Supabase Auth**.

- **Method:** email magic-link (passwordless) for a small, fixed set of admins.
  No public sign-up — admins are provisioned by hand.
- **Admin identity:** an `admins` table keyed by `auth.uid()` (or a
  `app_metadata.role = 'admin'` claim set via the service role). A helper
  `is_admin()` SQL function reads it; every admin RLS policy calls it.

```sql
create table if not exists admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  created_at timestamptz not null default now()
);
alter table admins enable row level security;
create policy "admin reads own admin row" on admins
  for select to authenticated using (user_id = auth.uid());

create or replace function is_admin() returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;
```

- **Client guard:** `RequireAuth` becomes a real guard — reads the Supabase session,
  checks the admin row, redirects non-admins to `/auth`. The role check is defense
  in depth; RLS is the real boundary.
- **`/auth`:** real magic-link request form (email → "check your inbox"). The demo
  role switcher is removed.

## 4. Data access layer

Per table, add admin RLS so an authenticated admin can read, and update where the
console needs it. Anon `insert` policies stay as-is.

```sql
-- Applied to each of the six tables (select), plus update where noted.
create policy "admin reads applications" on internship_applications
  for select to authenticated using (is_admin());
create policy "admin updates applications" on internship_applications
  for update to authenticated using (is_admin()) with check (is_admin());
-- repeat select for agreements, completions, waitlist_registrations,
-- contact_submissions, newsletter_subscribers; update for completions.
```

Add decision-audit columns:

```sql
alter table internship_applications
  add column if not exists decided_by  uuid references auth.users (id),
  add column if not exists decided_at  timestamptz,
  add column if not exists admin_note  text;
alter table internship_completions
  add column if not exists decided_by  uuid references auth.users (id),
  add column if not exists decided_at  timestamptz;
```

Client reads go through a typed repository (`src/lib/admin.ts`) over the
authenticated Supabase client — one function per query, TanStack Query hooks on top,
mirroring `src/hooks/useContent.ts`.

## 5. Console surfaces

Route root `/admin`, behind the real guard. Left nav (reuse `AppLayout` + `ADMIN_NAV`).

| Route | Purpose | Reads | Actions |
| --- | --- | --- | --- |
| `/admin` | Overview: counts and recent activity across all six tables | all (counts) | none |
| `/admin/applications` | Review internship applications | `internship_applications` | **Approve** (`status → offered`, fires `send-approval-email`), **Reject** (`status → rejected`), set `reviewing`, add note |
| `/admin/agreements` | Signed agreements (read-only record) | `internship_agreements` | view / open offer PDF-equivalent, CSV export |
| `/admin/completions` | Completion submissions + certificate issuance | `internship_completions` | **Approve** (`approved_by_admin`, `certificate_issued` → fires `send-completion-email`) |
| `/admin/waitlist` | Fellowship waitlist | `waitlist_registrations` | CSV export |
| `/admin/contact` | Venture / partnership enquiries | `contact_submissions` | mark handled, CSV export |
| `/admin/subscribers` | Newsletter list | `newsletter_subscribers` | CSV export |

Each list: server-side filter + search, pagination, and per-row detail drawer.
Replace the mock `workspace.ts`-backed views; keep their visual language.

### Application review detail
Shows every field (name, email, track, portfolio, experience, timeline, consent,
submitted-at) plus the decision panel. Approve/Reject writes `status`,
`decided_by = auth.uid()`, `decided_at = now()`, optional `admin_note`. The status
write is what the `send-approval-email` webhook already keys on — **no new email
code needed for approval**; rejection can optionally trigger a courteous decline
mail (future `send-decline-email`).

## 6. Email / automation (already built)

- `send-approval-email` — application `status → offered` → agreement link. **Exists.**
- `send-offer-email` — agreement signed → signed offer letter. **Exists.**
- `send-completion-email` — completion approved → certificate. **Exists.**

The console does not send mail directly; it changes rows and the existing Database
Webhooks fire. This keeps mail server-side and idempotent.

## 7. Build phases

1. **Auth foundation** — `admins` table + `is_admin()`, Supabase Auth magic-link,
   real `RequireAuth`, real `/auth`. Nothing reads data yet.
2. **Read-only console** — admin `select` RLS on all six tables, `src/lib/admin.ts`
   repository + hooks, wire the seven list views to live data (replace mock).
3. **Actions** — audit columns, application approve/reject, completion approval,
   "mark handled", CSV export. Verify the approval webhook still fires end-to-end.
4. **Polish** — overview counts, search/pagination, empty/error/loading states,
   detail drawers, mobile.

## 8. Acceptance criteria

- An anonymous client **cannot** `select` any of the six tables (verified with the
  anon key) — RLS denies it.
- A signed-in **non-admin** cannot read admin data or reach `/admin/*`.
- A signed-in admin sees live rows, and approving an application flips `status` to
  `offered`, records `decided_by`/`decided_at`, and the candidate receives the
  agreement-link email.
- Approving a completion issues the certificate email.
- No service-role key ships in the client bundle.
- The demo `AuthContext` and `workspace.ts` mock data are removed from `/admin/*`.

## 9. Out of scope (this spec)

- Builder-facing dashboard (`/dashboard/*`) — separate effort.
- Prefilling the agreement form from the approved application (small follow-up on
  the link + form query params).
- Role tiers beyond a single `admin` (e.g. reviewer vs. owner).
