import { supabase } from "./supabase";

/**
 * Admin data + auth layer (docs/admin-spec.md). Every read here is gated by
 * Supabase RLS (`is_admin()`), so these only return rows when the caller holds
 * an authenticated admin session — the anon key alone gets nothing back.
 */

// ── Auth ─────────────────────────────────────────────────────────────────────

/** Send a magic-link to an admin email. No public sign-up exists. */
export async function sendAdminMagicLink(email: string, redirectTo: string) {
  return supabase.auth.signInWithOtp({
    email: email.trim(),
    options: { emailRedirectTo: redirectTo, shouldCreateUser: false },
  });
}

export async function adminSignOut() {
  return supabase.auth.signOut();
}

export async function getSessionEmail(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  return data.session?.user.email ?? null;
}

/** True only if the signed-in user has a row in `admins` (RLS-enforced). */
export async function checkIsAdmin(): Promise<boolean> {
  const { data, error } = await supabase.from("admins").select("user_id").limit(1);
  if (error) return false;
  return (data?.length ?? 0) > 0;
}

// ── Row shapes (read) ────────────────────────────────────────────────────────

export type ApplicationStatus = "new" | "reviewing" | "offered" | "rejected";

export interface ApplicationRecord {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string;
  track: string;
  portfolio: string | null;
  experience: string;
  timeline: string;
  consent: boolean;
  status: ApplicationStatus;
  decided_at: string | null;
  admin_note: string | null;
}

export type AgreementDesignation = "junior_outreach_officer" | "senior_outreach_officer";

export interface AgreementRecord {
  id: string;
  created_at: string;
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
  signed_date: string;
  reference_no: string;
  internal_designation: AgreementDesignation | null;
}

export interface CompletionRecord {
  id: string;
  created_at: string;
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
  approved_by_admin: boolean;
  certificate_issued: boolean;
  reference_no: string;
}

export interface WaitlistRecord {
  id: string;
  created_at: string;
  name: string;
  email: string;
  track: string;
  stage: string | null;
  work: string | null;
}

export interface ContactRecord {
  id: string;
  created_at: string;
  name: string;
  email: string;
  organization: string;
  role: string | null;
  enquiry_type: string;
  related_venture: string | null;
  problem: string;
  timeline: string | null;
  heard_via: string | null;
  handled: boolean;
}

export interface SubscriberRecord {
  id: string;
  created_at: string;
  email: string;
}

const newest = { ascending: false } as const;

// ── Reads ────────────────────────────────────────────────────────────────────

export const listApplications = () =>
  supabase.from("internship_applications").select("*").order("created_at", newest);

export const listAgreements = () =>
  supabase.from("internship_agreements").select("*").order("created_at", newest);

export const listCompletions = () =>
  supabase.from("internship_completions").select("*").order("created_at", newest);

export const listWaitlist = () =>
  supabase.from("waitlist_registrations").select("*").order("created_at", newest);

export const listContact = () =>
  supabase.from("contact_submissions").select("*").order("created_at", newest);

export const listSubscribers = () =>
  supabase.from("newsletter_subscribers").select("*").order("created_at", newest);

// ── Actions ──────────────────────────────────────────────────────────────────

/**
 * Set an application's status. `offered` is the approval state — the
 * send-approval-email webhook keys on the transition into it and mails the
 * candidate their agreement link. Records who/when for the audit trail.
 */
export async function setApplicationStatus(
  id: string,
  status: ApplicationStatus,
  note?: string,
) {
  const { data: sess } = await supabase.auth.getSession();
  return supabase
    .from("internship_applications")
    .update({
      status,
      decided_by: sess.session?.user.id ?? null,
      decided_at: new Date().toISOString(),
      ...(note !== undefined ? { admin_note: note } : {}),
    })
    .eq("id", id);
}

/** Approve a completion — issues the certificate (send-completion-email fires). */
export async function approveCompletion(id: string) {
  const { data: sess } = await supabase.auth.getSession();
  return supabase
    .from("internship_completions")
    .update({
      approved_by_admin: true,
      certificate_issued: true,
      decided_by: sess.session?.user.id ?? null,
      decided_at: new Date().toISOString(),
    })
    .eq("id", id);
}

/** Record (or clear) the internal designation on a signed agreement. Admin-only, never candidate-facing. */
export async function setAgreementDesignation(id: string, designation: AgreementDesignation | null) {
  return supabase.from("internship_agreements").update({ internal_designation: designation }).eq("id", id);
}

export async function setContactHandled(id: string, handled: boolean) {
  return supabase.from("contact_submissions").update({ handled }).eq("id", id);
}

// ── CSV export ───────────────────────────────────────────────────────────────

/** Build a CSV string from records and trigger a client-side download. */
export function downloadCsv<T extends Record<string, unknown>>(
  filename: string,
  rows: T[],
  columns: (keyof T)[],
) {
  const esc = (v: unknown) => {
    const s = v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const header = columns.map((c) => esc(c)).join(",");
  const body = rows.map((r) => columns.map((c) => esc(r[c])).join(",")).join("\n");
  const blob = new Blob([`${header}\n${body}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
