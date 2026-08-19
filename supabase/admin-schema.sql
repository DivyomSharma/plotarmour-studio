-- ============================================================================
-- In-app admin console (docs/admin-spec.md). Run AFTER schema.sql.
-- Grants authenticated admins read/act access; anon insert policies are
-- untouched. Safe to re-run.
-- ============================================================================

-- ── Admin identity ───────────────────────────────────────────────────────────
create table if not exists admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  created_at timestamptz not null default now()
);
alter table admins enable row level security;

drop policy if exists "admin reads own admin row" on admins;
create policy "admin reads own admin row" on admins
  for select to authenticated using (user_id = auth.uid());

create or replace function is_admin() returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

-- Provision an admin (run once per admin, after they have signed in once so the
-- auth.users row exists):
--   insert into admins (user_id, email)
--   select id, email from auth.users where email = 'you@example.com'
--   on conflict do nothing;

-- ── Decision-audit columns ───────────────────────────────────────────────────
alter table internship_applications
  add column if not exists decided_by uuid references auth.users (id),
  add column if not exists decided_at timestamptz,
  add column if not exists admin_note text;

alter table internship_completions
  add column if not exists decided_by uuid references auth.users (id),
  add column if not exists decided_at timestamptz;

alter table contact_submissions
  add column if not exists handled boolean not null default false;

-- ── Admin read/act policies ──────────────────────────────────────────────────
-- select for all six tables; update where the console acts.

drop policy if exists "admin reads applications" on internship_applications;
create policy "admin reads applications" on internship_applications
  for select to authenticated using (is_admin());
drop policy if exists "admin updates applications" on internship_applications;
create policy "admin updates applications" on internship_applications
  for update to authenticated using (is_admin()) with check (is_admin());

drop policy if exists "admin reads agreements" on internship_agreements;
create policy "admin reads agreements" on internship_agreements
  for select to authenticated using (is_admin());

drop policy if exists "admin reads completions" on internship_completions;
create policy "admin reads completions" on internship_completions
  for select to authenticated using (is_admin());
drop policy if exists "admin updates completions" on internship_completions;
create policy "admin updates completions" on internship_completions
  for update to authenticated using (is_admin()) with check (is_admin());

drop policy if exists "admin reads waitlist" on waitlist_registrations;
create policy "admin reads waitlist" on waitlist_registrations
  for select to authenticated using (is_admin());

drop policy if exists "admin reads contact" on contact_submissions;
create policy "admin reads contact" on contact_submissions
  for select to authenticated using (is_admin());
drop policy if exists "admin updates contact" on contact_submissions;
create policy "admin updates contact" on contact_submissions
  for update to authenticated using (is_admin()) with check (is_admin());

drop policy if exists "admin reads subscribers" on newsletter_subscribers;
create policy "admin reads subscribers" on newsletter_subscribers
  for select to authenticated using (is_admin());
