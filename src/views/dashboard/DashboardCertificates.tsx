import { useState, useEffect, type FormEvent } from "react";
import { AppLayout } from "@/components/app/AppLayout";
import { DASHBOARD_NAV } from "@/content/appNav";
import { insertCompletion, getCompletionsByEmail, type InternshipCompletionRow } from "@/lib/supabase";
import { TextField, TextAreaField, SelectField, FieldError } from "@/components/forms/Fields";
import { Check, Clock, FileText, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";

const POSITIONS = [
  "AI Content Creation Intern",
  "Social Media & Brand Marketing Intern",
  "UI/UX & Graphic Design Intern",
  "Web Development Intern (Frontend)",
  "Web Development Intern (Backend)",
  "Web Development Intern (Full Stack)",
  "Research & Development Intern",
  "Business Marketing Operations Intern",
];

const DEPARTMENTS = ["R&D", "Dev", "Design", "Market", "BizOps", "AI"];

export default function DashboardCertificates() {
  const [email, setEmail] = useState("");
  const [checking, setChecking] = useState(false);
  const [emailLocked, setEmailLocked] = useState(false);
  const [completions, setCompletions] = useState<InternshipCompletionRow[]>([]);
  
  const [formValues, setFormValues] = useState({
    fullName: "",
    position: "",
    department: "",
    startDate: "",
    endDate: "",
    workDone: "",
    contributions: "",
    skillsLearned: "",
    externalCertUrl: "",
    curriculumComplete: false,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof typeof formValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const checkStatus = async (emailInput: string) => {
    if (!emailInput.trim()) return;
    setChecking(true);
    const { data, error } = await getCompletionsByEmail(emailInput.trim());
    setChecking(false);
    if (!error && data) {
      setCompletions(data);
      setEmailLocked(true);
    }
  };

  const onFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errors: typeof formErrors = {};
    if (!formValues.fullName.trim()) errors.fullName = "Preferred name is required.";
    if (!formValues.position) errors.position = "Select your position.";
    if (!formValues.department) errors.department = "Select your department.";
    if (!formValues.startDate) errors.startDate = "Select start date.";
    if (!formValues.endDate) errors.endDate = "Select end date.";
    if (formValues.workDone.trim().length < 15) errors.workDone = "Provide a brief description of work done (min 15 chars).";
    if (formValues.contributions.trim().length < 15) errors.contributions = "List your key contributions (min 15 chars).";
    if (formValues.skillsLearned.trim().length < 10) errors.skillsLearned = "List the tools and skills learned.";
    if (!formValues.externalCertUrl.trim().startsWith("http")) errors.externalCertUrl = "Enter a valid external certificate verification link.";
    if (!formValues.curriculumComplete) errors.curriculumComplete = "Confirm your curriculum completion.";

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    const ref = `PA-CERT-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const { error } = await insertCompletion({
      full_name: formValues.fullName.trim(),
      email: email.trim(),
      position: formValues.position,
      department: formValues.department,
      start_date: formValues.startDate,
      end_date: formValues.endDate,
      work_done: formValues.workDone.trim(),
      contributions: formValues.contributions.trim(),
      skills_learned: formValues.skillsLearned.trim(),
      external_cert_url: formValues.externalCertUrl.trim(),
      curriculum_complete: formValues.curriculumComplete,
      reference_no: ref,
    });

    setSubmitting(false);
    if (error) {
      setMessage("Failed to submit request — please try again.");
    } else {
      setMessage("Request logged successfully.");
      checkStatus(email);
    }
  };

  const activeRequest = completions[0];

  return (
    <AppLayout title="Certificates · PlotArmour Studio" section="Builder workspace" nav={DASHBOARD_NAV}>
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Certificates & Completion</h1>
        <p className="text-sm text-subtle">
          Request your formal Internship Completion Letter and verifiable Certificate.
        </p>
      </div>

      {/* Step 1: Email check */}
      {!emailLocked ? (
        <div className="mt-8 max-w-md rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
          <h2 className="font-display text-base font-semibold text-ink mb-2">Access Your Completion Portal</h2>
          <p className="text-[13px] text-subtle mb-4 leading-relaxed">
            Enter the email address associated with your agreement to check status or request completion.
          </p>
          <div className="flex gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 rounded-md border border-[var(--hairline-strong)] bg-surface-0 px-3 py-2 text-sm text-ink outline-none focus:border-ink"
            />
            <button
              onClick={() => checkStatus(email)}
              disabled={checking || !email}
              className="studio-button studio-button-primary disabled:opacity-50"
            >
              {checking ? "Checking…" : "Enter"}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8">
          {/* Back button to swap emails */}
          <button
            onClick={() => {
              setEmailLocked(false);
              setCompletions([]);
            }}
            className="text-[11px] font-mono uppercase text-subtle hover:text-ink transition-colors mb-6"
          >
            ← Check different email
          </button>

          {activeRequest ? (
            <div className="max-w-2xl space-y-6">
              {/* Request logged status */}
              <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
                <div className="flex items-center gap-3">
                  {activeRequest.approved_by_admin ? (
                    <span className="grid h-10 w-10 place-items-center rounded-md border border-engineering/20 bg-engineering/10 text-engineering">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                  ) : (
                    <span className="grid h-10 w-10 place-items-center rounded-md border border-operations/20 bg-operations/10 text-operations animate-pulse">
                      <Clock className="h-5 w-5" />
                    </span>
                  )}
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">
                      {activeRequest.approved_by_admin ? "Certificate Issued" : "Review Awaiting Approval"}
                    </h3>
                    <p className="text-[12px] text-subtle mt-0.5 font-mono">
                      Ref: {activeRequest.reference_no} · Status: {activeRequest.approved_by_admin ? "Approved" : "Under review"}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-[var(--hairline)] pt-4 space-y-3.5 text-[13px] leading-relaxed text-subtle">
                  <p>
                    <strong>Position:</strong> {activeRequest.position}<br />
                    <strong>Department:</strong> {activeRequest.department}<br />
                    <strong>Tenure:</strong> {activeRequest.start_date} to {activeRequest.end_date}
                  </p>
                  
                  {activeRequest.approved_by_admin ? (
                    <div className="rounded border border-engineering/20 bg-engineering/5 p-4 text-[13px] text-subtle leading-relaxed">
                      <p className="font-semibold text-ink mb-1">Signed Certificate Dispatched</p>
                      Your official **Internship Completion Certificate** and **Completion Letter** have been compiled and sent to <strong className="text-ink">{activeRequest.email}</strong>. If you cannot find the mail, please verify in your spam directory.
                    </div>
                  ) : (
                    <div className="rounded border border-[var(--hairline)] bg-surface-0 p-4 text-[13px] text-subtle leading-relaxed">
                      <p className="font-semibold text-ink mb-1">Verification Pipeline</p>
                      Our operations leads are validating your **Fellowship Curriculum Completion** and checking your uploaded **External Certification link**. Once authorized, the signed offer documents will automatically trigger to your inbox.
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Submission Form */
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)]">
              <div>
                <h2 className="font-display text-lg font-semibold text-ink mb-1">Submit Completion request</h2>
                <p className="text-sm text-subtle mb-6">
                  Provide your work summaries and verification credentials to apply for graduation.
                </p>

                <form onSubmit={onFormSubmit} className="max-w-xl space-y-6">
                  {message && <p className="text-sm font-mono text-engineering">{message}</p>}
                  
                  <TextField
                    id="f-fullName"
                    label="Preferred Name on Certificate"
                    required
                    value={formValues.fullName}
                    onChange={(v) => setFormValues((prev) => ({ ...prev, fullName: v }))}
                    error={formErrors.fullName}
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <SelectField
                      id="f-position"
                      label="Internship Position Completed"
                      required
                      value={formValues.position}
                      onChange={(v) => setFormValues((prev) => ({ ...prev, position: v }))}
                      error={formErrors.position}
                      options={POSITIONS}
                      placeholder="Choose one"
                    />

                    <SelectField
                      id="f-department"
                      label="Department"
                      required
                      value={formValues.department}
                      onChange={(v) => setFormValues((prev) => ({ ...prev, department: v }))}
                      error={formErrors.department}
                      options={DEPARTMENTS}
                      placeholder="Choose one"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="f-startDate" className="block text-[13px] font-medium text-ink mb-1.5">
                        Internship Start Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="f-startDate"
                        type="date"
                        required
                        value={formValues.startDate}
                        onChange={(e) => setFormValues((prev) => ({ ...prev, startDate: e.target.value }))}
                        className="w-full rounded-md border border-[var(--hairline-strong)] bg-surface-1 px-3 py-2 text-sm text-ink outline-none focus:border-ink"
                      />
                      {formErrors.startDate && <FieldError id="f-startDate-err">{formErrors.startDate}</FieldError>}
                    </div>
                    <div>
                      <label htmlFor="f-endDate" className="block text-[13px] font-medium text-ink mb-1.5">
                        Internship End Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="f-endDate"
                        type="date"
                        required
                        value={formValues.endDate}
                        onChange={(e) => setFormValues((prev) => ({ ...prev, endDate: e.target.value }))}
                        className="w-full rounded-md border border-[var(--hairline-strong)] bg-surface-1 px-3 py-2 text-sm text-ink outline-none focus:border-ink"
                      />
                      {formErrors.endDate && <FieldError id="f-endDate-err">{formErrors.endDate}</FieldError>}
                    </div>
                  </div>

                  <TextAreaField
                    id="f-workDone"
                    label="Brief Description of Work Done"
                    hint="A brief summary of your core assignments (e.g. 'Built and optimized the dashboard pages...')"
                    required
                    rows={3}
                    value={formValues.workDone}
                    onChange={(v) => setFormValues((prev) => ({ ...prev, workDone: v }))}
                    error={formErrors.workDone}
                  />

                  <TextAreaField
                    id="f-contributions"
                    label="Key Contributions"
                    hint="Highlight specific metrics or impact (e.g. 'Optimized loader latency, wired Supabase to forms')"
                    required
                    rows={3}
                    value={formValues.contributions}
                    onChange={(v) => setFormValues((prev) => ({ ...prev, contributions: v }))}
                    error={formErrors.contributions}
                  />

                  <TextField
                    id="f-skillsLearned"
                    label="Skills & Tools Learned"
                    placeholder="e.g. Next.js, Git, TypeScript, Supabase RLS"
                    required
                    value={formValues.skillsLearned}
                    onChange={(v) => setFormValues((prev) => ({ ...prev, skillsLearned: v }))}
                    error={formErrors.skillsLearned}
                  />

                  <TextField
                    id="f-externalCertUrl"
                    label="External Course Certificate Verification Link"
                    placeholder="https://..."
                    required
                    hint="Verification link to your completed external course certificate (e.g. Coursera Google UX, HubSpot, freeCodeCamp)"
                    value={formValues.externalCertUrl}
                    onChange={(v) => setFormValues((prev) => ({ ...prev, externalCertUrl: v }))}
                    error={formErrors.externalCertUrl}
                  />

                  <div>
                    <label className="flex items-start gap-2.5 text-[13px] leading-snug text-subtle">
                      <input
                        id="f-curriculumComplete"
                        type="checkbox"
                        checked={formValues.curriculumComplete}
                        onChange={(e) => setFormValues((prev) => ({ ...prev, curriculumComplete: e.target.checked }))}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
                      />
                      <span>
                        I confirm that my Fellowship Curriculum has been fully completed and matches the track requirements. <span className="text-red-500">*</span>
                      </span>
                    </label>
                    {formErrors.curriculumComplete && <FieldError id="f-curriculumComplete-err">{formErrors.curriculumComplete}</FieldError>}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="studio-button studio-button-primary disabled:opacity-60"
                  >
                    {submitting ? "Logging Request…" : <>Request Completion Certificate <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </form>
              </div>

              <aside className="lg:pt-14">
                <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 space-y-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                    <FileText className="h-5 w-5 text-ink" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-ink">Completion Requirements</h3>
                  <p className="text-[13px] leading-relaxed text-subtle">
                    To graduate and receive your signed completion credentials, you must upload:
                  </p>
                  <ul className="space-y-2.5 text-[12px] text-subtle">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-engineering shrink-0 mt-0.5" />
                      Verification link of your completed external course certificate.
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-engineering shrink-0 mt-0.5" />
                      Detailed summary of work done & key contributions.
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-engineering shrink-0 mt-0.5" />
                      Fellowship curriculum complete approval by the reporting lead.
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          )}
        </div>
      )}
    </AppLayout>
  );
}
