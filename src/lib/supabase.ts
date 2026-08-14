import { createClient } from "@supabase/supabase-js";

/**
 * Supabase client singleton.
 *
 * Required env vars (set in .env.local — never commit real values):
 *   VITE_SUPABASE_URL   — https://xxxx.supabase.co
 *   VITE_SUPABASE_ANON_KEY — eyJ... public anon key
 *
 * When either var is missing the client still constructs but every query
 * will fail with a network error, which surfaces as an handled error state
 * in each form rather than a hard crash.
 */
const url = import.meta.env.VITE_SUPABASE_URL ?? "";
const key = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";

export const supabase = createClient(url, key);

// ── Table row types (match the SQL schema in supabase/schema.sql) ────────────

export interface WaitlistRow {
  name: string;
  email: string;
  track: string;
  stage?: string;
  work?: string;
}

export interface ContactRow {
  name: string;
  email: string;
  organization: string;
  role?: string;
  enquiry_type: string;
  related_venture?: string;
  problem: string;
  timeline?: string;
  heard_via?: string;
}

export interface NewsletterRow {
  email: string;
}

export interface InternshipApplicationRow {
  name: string;
  email: string;
  track: string;
  portfolio?: string;
  experience: string;
  timeline: string;
  consent: boolean;
}

// ── Typed insert helpers ─────────────────────────────────────────────────────

export async function insertWaitlist(row: WaitlistRow) {
  return supabase.from("waitlist_registrations").insert(row);
}

export async function insertContact(row: ContactRow) {
  return supabase.from("contact_submissions").insert(row);
}

export async function insertNewsletter(row: NewsletterRow) {
  return supabase.from("newsletter_subscribers").insert(row);
}

export async function insertInternshipApplication(row: InternshipApplicationRow) {
  return supabase.from("internship_applications").insert(row);
}

// ── Internship Agreement ───────────────────────────────────────────────────

export interface InternshipAgreementRow {
  full_name: string;
  email: string;
  phone_number: string;
  position: string;
  department: string;
  start_date: string;
  end_date: string;
  work_mode: string;
  signed_name: string;
  reference_no: string;
}

export async function insertAgreement(row: InternshipAgreementRow) {
  return supabase.from("internship_agreements").insert(row);
}

