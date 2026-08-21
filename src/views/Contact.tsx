import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, AlertCircle } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import {
  ErrorSummary,
  FieldError,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/forms/Fields";
import { useVentures } from "@/hooks/useContent";
import { STUDIO } from "@/content/studio";
import { insertContact } from "@/lib/supabase";

/**
 * Venture & partnership enquiry (PRD §27.1). Talent/program enquiries have a
 * separate path and consent — they route to the internship application, not
 * this form (PRD §15.5: forms must not mix data requirements or consent).
 */

type Field = "name" | "email" | "organization" | "enquiryType" | "problem" | "consent";
type Errors = Partial<Record<Field, string>>;

const ENQUIRY_TYPES = [
  "Brand & Digital Product Development",
  "Growth & Marketing Campaign",
  "AI & Workflow Automation System",
  "New Venture / Ecosystem Partnership",
  "Other Inquiry"
];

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
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const [attempt, setAttempt] = useState(0);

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

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    setAttempt((n) => n + 1);
    if (Object.keys(e).length > 0) return;
    const ref = `PA-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setLoading(true);
    setSubmitError("");
    const { error } = await insertContact({
      name: values.name.trim(),
      email: values.email.trim(),
      organization: values.organization.trim(),
      role: values.role.trim() || undefined,
      enquiry_type: values.enquiryType,
      related_venture: values.relatedVenture || undefined,
      problem: values.problem.trim(),
      timeline: values.timeline.trim() || undefined,
      heard_via: values.heardVia.trim() || undefined,
      reference: ref,
    });
    setLoading(false);
    if (error) {
      setSubmitError("Something went wrong — please try again or reach us on WhatsApp.");
      return;
    }
    setReference(ref);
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
                <ErrorSummary entries={errorList} attempt={attempt} />
                {submitError && (
                  <div role="alert" className="mb-4 flex items-start gap-2.5 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {submitError}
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

                  <TextAreaField
                    id="f-problem"
                    label="Problem summary"
                    required
                    value={values.problem}
                    onChange={(v) => set("problem", v)}
                    onBlur={() => validateField("problem")}
                    error={errors.problem}
                    placeholder="What operational problem are you trying to solve?"
                  />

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

                  <button type="submit" disabled={loading} className="studio-button studio-button-primary self-start disabled:opacity-60">
                    {loading ? "Sending…" : <>Send enquiry <ArrowRight className="h-4 w-4" /></>}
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
