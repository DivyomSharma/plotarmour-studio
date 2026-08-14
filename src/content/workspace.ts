/**
 * DEMO workspace data for the authenticated dashboard/admin shells.
 * Illustrative only — not a real backend. Task states use the controlled
 * vocabulary from the content model (PRD §22.2).
 */

export type TaskState =
  | "not started"
  | "in progress"
  | "blocked"
  | "in review"
  | "changes requested"
  | "complete"
  | "cancelled";

export interface DashTask {
  id: string;
  title: string;
  project: string;
  state: TaskState;
  priority: "low" | "medium" | "high";
  due: string;
}

export const NOW_ITEM = {
  project: "Verity — field operations console",
  milestone: "Ship the inspections module",
  due: "2026-08-14",
  owner: "You",
};

export const TASKS: DashTask[] = [
  { id: "t1", title: "Wire inspection form validation", project: "Verity", state: "in progress", priority: "high", due: "2026-08-08" },
  { id: "t2", title: "Review dashboard empty states", project: "Verity", state: "in review", priority: "medium", due: "2026-08-09" },
  { id: "t3", title: "Draft field-ops onboarding copy", project: "Verity", state: "not started", priority: "low", due: "2026-08-12" },
  { id: "t4", title: "Fix offline sync edge case", project: "Verity", state: "blocked", priority: "high", due: "2026-08-10" },
];

export const NEEDS_ACTION = [
  { id: "n1", label: "Reviewer left changes on “Dashboard empty states”", href: "/dashboard/tasks" },
  { id: "n2", label: "Acknowledge updated contribution policy", href: "/dashboard/settings" },
];

export const LEARNING = {
  track: "Platform engineering",
  module: "Reliable data sync",
  progress: 0.6,
  nextAssignment: "Instrument the sync retry path",
};

export const CERTIFICATES = [
  { id: "c1", name: "Foundations of venture engineering", issued: "2026-07-20", verifyId: "PA-CERT-4F9K2" },
];

export const ANNOUNCEMENTS = [
  { id: "a1", title: "New blueprint: operations console", date: "2026-08-01", kind: "Resource" },
  { id: "a2", title: "Convoke entered validation", date: "2026-08-02", kind: "Venture" },
];

// --- Admin ---

export type ApplicationState = "submitted" | "under review" | "interview" | "accepted" | "rejected";

export interface AdminApplication {
  id: string;
  name: string;
  track: string;
  state: ApplicationState;
  submitted: string;
  consent: boolean;
}

export const APPLICATIONS: AdminApplication[] = [
  { id: "ap1", name: "Applicant A", track: "Web Development", state: "under review", submitted: "2026-07-30", consent: true },
  { id: "ap2", name: "Applicant B", track: "UI/UX & Graphic Design", state: "interview", submitted: "2026-07-28", consent: true },
  { id: "ap3", name: "Applicant C", track: "AI Content Creation", state: "submitted", submitted: "2026-08-01", consent: true },
  { id: "ap4", name: "Applicant D", track: "Research & Development", state: "accepted", submitted: "2026-07-22", consent: true },
];

export const ADMIN_PROJECTS = [
  { id: "pj1", name: "Verity — field operations console", venture: "Verity", members: 4, milestone: "Inspections module", risk: "On track" },
  { id: "pj2", name: "Verity — production module", venture: "Verity", members: 3, milestone: "Quality control MVP", risk: "Watch" },
];

export const ADMIN_QUEUE = [
  { id: "q1", label: "3 applications awaiting review", href: "/admin/applications" },
  { id: "q2", label: "1 certificate pending issuance", href: "/admin/certificates" },
  { id: "q3", label: "Contribution policy needs re-approval", href: "/admin" },
];

export const TASK_STATE_TONE: Record<TaskState, string> = {
  "not started": "text-subtle",
  "in progress": "text-research",
  blocked: "text-journal",
  "in review": "text-operations",
  "changes requested": "text-experiments",
  complete: "text-engineering",
  cancelled: "text-subtle",
};
