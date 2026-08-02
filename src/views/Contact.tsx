import { useMemo, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { useVentures } from "@/hooks/useContent";
import { STUDIO } from "@/content/studio";

/**
 * Venture & partnership enquiry (PRD §27.1). Talent/program enquiries have a
 * separate path and consent — they route to the internship application, not
 * this form (PRD §15.5: forms must not mix data requirements or consent).
 */

type Field = "name" | "email" | "organization" | "enquiryType" | "problem" | "consent";
type Errors = Partial<Record<Field, string>>;

const ENQUIRY_TYPES = ["New venture", "Partnership", "Enterprise engagement", "Other"];

export default function Contact() {
  const { data: ventures } = useVentures();
  const [values, setValues] = useState({
    name: "",
    email: "",
    organization: "",
    role: "",
    enquiryType: "",
    relatedVenture: "",
    problem: "",
    timeline: "",
    heardVia: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);

  const set = (key: keyof typeof values, value: string | boolean) =>
    setValues((v) => ({ ...v, [key]: value }));

  const validate = (): Errors => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "Enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) e.email = "Enter a valid work email.";
    if (!values.organization.trim()) e.organization = "Enter your organization.";
    if (!values.enquiryType) e.enquiryType = "Choose an enquiry type.";
    if (values.problem.trim().length < 20) e.problem = "Add a little more detail (at least 20 characters).";
    if (!values.consent) e.consent = "Please agree to the privacy notice to continue.";
    return e;
  };

  const validateField = (field: Field) => {
    const e = validate();
    setErrors((prev) => ({ ...prev, [field]: e[field] }));
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      summaryRef.current?.focus();
      return;
    }
    // Stubbed submit — no backend wired. Generate a confirmation reference.
    setReference(`PA-${Date.now().toString(36).toUpperCase().slice(-6)}`);
    setSubmitted(true);
  };

  const errorList = useMemo(() => Object.entries(errors).filter(([, v]) => v), [errors]);

  return (
    <StudioPage
      title="Contact · PlotArmour Studio"
      description="Start a venture or partnership conversation with PlotArmour Studio, or find the talent and program path."
      path="/contact"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Contact", href: "/contact" },
      ]}
    >
      <section className="container-wide py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
          {/* Form / confirmation */}
          <div>
            <p className="mono-label">Venture & partnership</p>
            <h1 className="mt-4 max-w-2xl font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
              Bring an operational problem into the Studio.
            </h1>

            {submitted ? (
              <div className="mt-8 max-w-xl rounded-lg border border-engineering/25 bg-engineering/10 p-7">
                <span className="grid h-10 w-10 place-items-center rounded-md border border-engineering/30 text-engineering">
                  <Check className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-xl font-semibold text-ink">Enquiry received</h2>
                <p className="mt-2 text-sm leading-relaxed text-subtle">
                  Your reference is{" "}
                  <span className="font-mono text-ink">{reference}</span>. We read every venture
                  enquiry and reply to serious ones directly. We use your details only to respond to
                  this enquiry.
                </p>
                <a
                  href={STUDIO.ventureEnquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-button studio-button-secondary mt-6"
                >
                  Prefer WhatsApp? <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-8 max-w-xl">
                {/* Accessible error summary */}
                {errorList.length > 0 && (
                  <div
                    ref={summaryRef}
                    tabIndex={-1}
                    role="alert"
                    className="mb-6 rounded-md border border-journal/40 bg-journal/10 p-4 text-sm"
                  >
                    <p className="font-medium text-ink">Please fix the following:</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-subtle">
                      {errorList.map(([field, msg]) => (
                        <li key={field}>
                          <a href={`#f-${field}`} className="underline underline-offset-2 hover:text-ink">
                            {msg}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid gap-5">
                  <TextField id="f-name" label="Name" required value={values.name} onChange={(v) => set("name", v)} onBlur={() => validateField("name")} error={errors.name} />
                  <TextField id="f-email" label="Work email" type="email" required value={values.email} onChange={(v) => set("email", v)} onBlur={() => validateField("email")} error={errors.email} />
                  <TextField id="f-organization" label="Organization" required value={values.organization} onChange={(v) => set("organization", v)} onBlur={() => validateField("organization")} error={errors.organization} />
                  <TextField id="f-role" label="Role" hint="Optional" value={values.role} onChange={(v) => set("role", v)} />

                  <SelectField
                    id="f-enquiryType"
                    label="Enquiry type"
                    required
                    value={values.enquiryType}
                    onChange={(v) => set("enquiryType", v)}
                    onBlur={() => validateField("enquiryType")}
                    error={errors.enquiryType}
                    options={ENQUIRY_TYPES}
                    placeholder="Choose one"
                  />

                  <SelectField
                    id="f-relatedVenture"
                    label="Relevant venture"
                    hint="Optional"
                    value={values.relatedVenture}
                    onChange={(v) => set("relatedVenture", v)}
                    options={(ventures ?? []).map((v) => v.name)}
                    placeholder="Not specific"
                  />

                  <div>
                    <FieldLabel htmlFor="f-problem" label="Problem summary" required />
                    <textarea
                      id="f-problem"
                      required
                      rows={4}
                      value={values.problem}
                      onChange={(e) => set("problem", e.target.value)}
                      onBlur={() => validateField("problem")}
                      aria-invalid={!!errors.problem}
                      aria-describedby={errors.problem ? "f-problem-err" : undefined}
                      className="mt-1.5 w-full rounded-md border border-[var(--hairline-strong)] bg-surface-1 px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-ink"
                      placeholder="What operational problem are you trying to solve?"
                    />
                    {errors.problem && <FieldError id="f-problem-err">{errors.problem}</FieldError>}
                  </div>

                  <TextField id="f-timeline" label="Desired timeline" hint="Optional" value={values.timeline} onChange={(v) => set("timeline", v)} />

                  {/* Consent */}
                  <div>
                    <label className="flex items-start gap-2.5 text-[13px] leading-snug text-subtle">
                      <input
                        id="f-consent"
                        type="checkbox"
                        checked={values.consent}
                        onChange={(e) => set("consent", e.target.checked)}
                        onBlur={() => validateField("consent")}
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? "f-consent-err" : undefined}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
                      />
                      <span>
                        I agree that PlotArmour Studio may use these details to respond to this
                        enquiry, per its privacy notice. We don't share them onward.
                      </span>
                    </label>
                    {errors.consent && <FieldError id="f-consent-err">{errors.consent}</FieldError>}
                  </div>

                  <button type="submit" className="studio-button studio-button-primary self-start">
                    Send enquiry <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Talent path — separate from the venture form */}
          <aside className="lg:pt-16">
            <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
              <p className="mono-label">Talent & programs</p>
              <h2 className="mt-3 font-display text-lg font-semibold text-ink">Looking to build with us?</h2>
              <p className="mt-2 text-sm leading-relaxed text-subtle">
                Internships, fellowships, and the wider builder network have their own path — with
                their own application and consent.
              </p>
              <Link to="/intern" className="studio-button studio-button-secondary mt-5 w-full">
                Apply to the internship <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-4 px-1 text-[13px] leading-relaxed text-subtle">
              Prefer email? Reach the team at{" "}
              <a href="mailto:career.theplotarmour@gmail.com" className="text-ink underline underline-offset-4">
                career.theplotarmour@gmail.com
              </a>
              .
            </p>
          </aside>
        </div>
      </section>
    </StudioPage>
  );
}

/* ------------------------------------------------------------------ */
/* Field primitives                                                     */
/* ------------------------------------------------------------------ */

function FieldLabel({ htmlFor, label, required, hint }: { htmlFor: string; label: string; required?: boolean; hint?: string }) {
  return (
    <label htmlFor={htmlFor} className="flex items-center gap-2 text-[13px] font-medium text-ink">
      {label}
      {required && <span className="text-journal">*</span>}
      {hint && <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">{hint}</span>}
    </label>
  );
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-[13px] text-journal">
      {children}
    </p>
  );
}

function TextField({
  id, label, value, onChange, onBlur, error, required, type = "text", hint,
}: {
  id: string; label: string; value: string; onChange: (v: string) => void; onBlur?: () => void;
  error?: string; required?: boolean; type?: string; hint?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} label={label} required={required} hint={hint} />
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className="mt-1.5 w-full rounded-md border border-[var(--hairline-strong)] bg-surface-1 px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-ink"
      />
      {error && <FieldError id={`${id}-err`}>{error}</FieldError>}
    </div>
  );
}

function SelectField({
  id, label, value, onChange, onBlur, error, required, options, placeholder, hint,
}: {
  id: string; label: string; value: string; onChange: (v: string) => void; onBlur?: () => void;
  error?: string; required?: boolean; options: string[]; placeholder: string; hint?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} label={label} required={required} hint={hint} />
      <select
        id={id}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className="mt-1.5 w-full rounded-md border border-[var(--hairline-strong)] bg-surface-1 px-3.5 py-2.5 text-sm text-ink focus:border-ink"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      {error && <FieldError id={`${id}-err`}>{error}</FieldError>}
    </div>
  );
}
