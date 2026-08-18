-- Internship applications.
-- Run in the Supabase SQL editor. Safe to re-run: every statement is guarded
-- except the policy, which errors if it already exists — drop it first if so.

create table if not exists internship_applications (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  email       text not null,
  track       text not null,     -- e.g. "Web Development", "UI/UX & Graphic Design"
  portfolio   text,              -- portfolio, LinkedIn, or GitHub link
  experience  text not null,     -- brief overview of what they have built
  timeline    text not null,     -- desired duration / start date
  consent     boolean not null default false,
  status      text not null default 'new'
              -- 'offered' is the approval state: setting it fires send-approval-email,
              -- which mails the candidate their /intern/agreement link.
              check (status in ('new', 'reviewing', 'offered', 'rejected'))
);

create index if not exists internship_applications_email on internship_applications (email);

alter table internship_applications enable row level security;

-- Anonymous visitors may insert an application and nothing else. No select
-- policy exists, so the anon key cannot read applications back.
create policy "anon insert internship"
  on internship_applications for insert
  to anon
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
  position        text not null,
  department      text not null,
  start_date      date not null,
  end_date        date not null,
  work_mode       text not null,
  signed_name     text not null,                       -- typed digital signature
  signed_date     date not null default current_date,
  reference_no    text not null unique                 -- PA-OFFER-XXXXXX
);

create index if not exists internship_agreements_email on internship_agreements (email);

alter table internship_agreements enable row level security;

drop policy if exists "anon insert agreements" on internship_agreements;
create policy "anon insert agreements"
  on internship_agreements for insert
  to anon
  with check (true);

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
  to anon
  with check (true);
