-- ── Contact submissions ──────────────────────────────────────────────────────
-- Venture & partnership enquiries from /contact. Anon can insert only.

create table if not exists contact_submissions (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  name             text not null,
  email            text not null,
  organization     text not null,
  role             text,
  enquiry_type     text not null,
  related_venture  text,
  problem          text not null,
  timeline         text,
  heard_via        text,
  reference        text not null unique
);

create index if not exists contact_submissions_email on contact_submissions (email);

alter table contact_submissions enable row level security;

drop policy if exists "anon insert contact" on contact_submissions;
create policy "anon insert contact"
  on contact_submissions for insert
  to anon
  with check (true);

-- ── Waitlist registrations ───────────────────────────────────────────────────

create table if not exists waitlist_registrations (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  email       text not null,
  track       text not null,
  stage       text,
  work        text
);

create index if not exists waitlist_registrations_email on waitlist_registrations (email);

alter table waitlist_registrations enable row level security;

drop policy if exists "anon insert waitlist" on waitlist_registrations;
create policy "anon insert waitlist"
  on waitlist_registrations for insert
  to anon
  with check (true);

-- ── Newsletter subscribers ───────────────────────────────────────────────────

create table if not exists newsletter_subscribers (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  email       text not null unique
);

alter table newsletter_subscribers enable row level security;

drop policy if exists "anon insert newsletter" on newsletter_subscribers;
create policy "anon insert newsletter"
  on newsletter_subscribers for insert
  to anon
  with check (true);

-- ── Internship applications ──────────────────────────────────────────────────
-- Run in the Supabase SQL editor. Safe to re-run: every statement is guarded
-- except the policy, which errors if it already exists — drop it first if so.

create table if not exists internship_applications (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  email       text not null,
  track       text not null,     -- e.g. "Client Acquisition Intern", "Full-Stack Development Intern"
  portfolio   text,              -- portfolio or website link
  experience  text not null,     -- brief overview of what they have built
  timeline    text not null,     -- preferred internship duration
  consent     boolean not null default false,
  status      text not null default 'new'
              -- 'offered' is the approval state: setting it fires send-approval-email,
              -- which mails the candidate their /intern/agreement link.
              check (status in ('new', 'reviewing', 'offered', 'rejected'))
);

create index if not exists internship_applications_email on internship_applications (email);

-- Additive columns for the expanded application form. Nullable — safe to
-- re-run, no backfill required. The existing anon-insert policy already
-- covers every column on the table, so no policy change is needed.
alter table internship_applications add column if not exists phone text;
alter table internship_applications add column if not exists location text;
alter table internship_applications add column if not exists linkedin text;
alter table internship_applications add column if not exists github text;
alter table internship_applications add column if not exists start_date text;   -- earliest start date, free text
alter table internship_applications add column if not exists weekly_hours text; -- weekly availability, free text
alter table internship_applications add column if not exists why_studio text;   -- optional "why PlotArmour Studio"

alter table internship_applications alter column experience drop not null;
alter table internship_applications alter column timeline drop not null;

alter table internship_applications enable row level security;

-- Anyone may insert an application and nothing else — signed-in visitors
-- (role authenticated) included, so a logged-in tester is not rejected. No select
-- policy exists for them, so the keys cannot read applications back.
drop policy if exists "anon insert internship" on internship_applications;
create policy "anon insert internship"
  on internship_applications for insert
  to anon, authenticated
  with check (true);

-- ── Internship agreements ────────────────────────────────────────────────────
-- A signed agreement. INSERT fires the `send-offer-email` edge function (via a
-- Database Webhook) which emails the compiled offer letter.

create table if not exists internship_agreements (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  full_name       text not null,
  email           text not null,
  phone_number    text not null,
  location        text not null,
  position        text not null,
  department      text not null,
  start_date      date not null,
  end_date        date not null,
  work_mode       text not null,
  signed_name     text not null,                       -- typed digital signature
  signed_date     date not null default current_date,
  reference_no    text not null unique                 -- PA-OFFER-XXXXXX
);

alter table internship_agreements add column if not exists location text not null default '';

-- Internal-only designation, assigned by an admin after the onboarding
-- assignment. Never set by the candidate-facing insert; never exposed on the
-- agreement page or offer email.
alter table internship_agreements add column if not exists internal_designation text
  check (internal_designation in ('junior_outreach_officer', 'senior_outreach_officer'));

create index if not exists internship_agreements_email on internship_agreements (email);

alter table internship_agreements enable row level security;

drop policy if exists "anon insert agreements" on internship_agreements;
create policy "anon insert agreements"
  on internship_agreements for insert
  to anon, authenticated
  with check (true);

drop policy if exists "admin reads agreements" on internship_agreements;
create policy "admin reads agreements"
  on internship_agreements for select
  to authenticated
  using (is_admin());

drop policy if exists "admin updates agreements" on internship_agreements;
create policy "admin updates agreements"
  on internship_agreements for update
  to authenticated
  using (is_admin())
  with check (is_admin());

-- ── Internship completions ───────────────────────────────────────────────────
-- Submitted at the end of an internship; admin approval issues the certificate.
-- Anon may insert only. Reads and the approval update run with the service role
-- (never the anon key), so no select/update policy is granted to anon.

create table if not exists internship_completions (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),
  full_name           text not null,
  email               text not null,
  position            text not null,
  department          text not null,
  start_date          date not null,
  end_date            date not null,
  work_done           text not null,
  contributions       text not null,
  skills_learned      text not null,
  external_cert_url   text not null,
  curriculum_complete boolean not null default false,
  approved_by_admin   boolean not null default false,
  certificate_issued  boolean not null default false,
  reference_no        text not null unique                 -- PA-CERT-XXXXXX
);

create index if not exists internship_completions_email on internship_completions (email);

alter table internship_completions enable row level security;

drop policy if exists "anon insert completions" on internship_completions;
create policy "anon insert completions"
  on internship_completions for insert
  to anon, authenticated
  with check (true);
