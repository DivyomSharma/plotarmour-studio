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
  reference: string;
}

export interface NewsletterRow {
  email: string;
}

export interface InternshipApplicationRow {
  name: string;
  email: string;
  phone: string;
  location?: string;
  track: string;
  portfolio?: string;
  linkedin?: string;
  github?: string;
  experience?: string;
  timeline?: string;
  start_date?: string;
  weekly_hours?: string;
  why_studio?: string;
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
// Inserting a signed agreement triggers the `send-offer-email` edge function
// (Database Webhook on INSERT), which compiles the letterhead and emails the
// intern their signed offer. See supabase/functions/send-offer-email.

export interface InternshipAgreementRow {
  full_name: string;
  email: string;
  phone_number: string;
  location: string;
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

// ── Internship Completion ──────────────────────────────────────────────────

export interface InternshipCompletionRow {
  id?: string;
  full_name: string;
  email: string;
  position: string;
  department: string;
  start_date: string;
  end_date: string;
  work_done: string;
  contributions: string;
  skills_learned: string;
  external_cert_url: string;
  curriculum_complete: boolean;
  approved_by_admin?: boolean;
  certificate_issued?: boolean;
  reference_no: string;
}

export async function insertCompletion(row: InternshipCompletionRow) {
  return supabase.from("internship_completions").insert(row);
}

export async function getAllCompletions() {
  return supabase.from("internship_completions").select("*").order("created_at", { ascending: false });
}

export async function updateCompletionApproval(id: string, approved: boolean) {
  return supabase
    .from("internship_completions")
    .update({ approved_by_admin: approved, certificate_issued: approved })
    .eq("id", id);
}


