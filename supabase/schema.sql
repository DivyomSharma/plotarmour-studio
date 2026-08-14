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
