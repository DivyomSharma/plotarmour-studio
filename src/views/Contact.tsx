import { useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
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
import { SALES_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from "@/content/contact";
import { ApplyMenu } from "@/components/shared/ApplyMenu";

/**
 * Venture & partnership enquiry (PRD §27.1). Talent/program enquiries have a
 * separate path and consent — they route to the internship application, not
 * this form (PRD §15.5: forms must not mix data requirements or consent).
 */

type Field = "name" | "email" | "organization" | "enquiryType" | "problem" | "consent";
type Errors = Partial<Record<Field, string>>;

const ENQUIRY_TYPES = [
  "Business Advisory & Managed Operations (Keystone)",
  "Merchandise, Bulk Apparel or Gifting (Merch)",
  "Custom Business Software",
  "Managed Store or Merchandise Drop",
  "Brand & Digital Product Development",
  "Growth & Marketing Campaign",
  "AI & Workflow Automation System",
  "New Venture / Ecosystem Partnership",
  "Other Inquiry"
];

const CONTACT_TYPES: Record<string, string> = {
  keystone: "Business Advisory & Managed Operations (Keystone)",
  software: "Custom Business Software",
  apparel: "Merchandise, Bulk Apparel or Gifting (Store)",
  store: "Managed Store or Merchandise Drop",
  website: "Brand & Digital Product Development",
  partner: "New Venture / Ecosystem Partnership",
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const entryType = searchParams.get("type") ?? "";
  const preset = Object.prototype.hasOwnProperty.call(CONTACT_TYPES, entryType) ? CONTACT_TYPES[entryType] : "";
  const audience = searchParams.get("audience") ?? "";
  const { data: ventures } = useVentures();
  const [values, setValues] = useState({
    name: "",
    email: "",
    organization: "",
    role: "",
    enquiryType: preset,
    relatedVenture: entryType === "keystone" ? "Keystone" : "",
    problem: "",
    timeline: "",
    heardVia: preset ? `Website: ${entryType}${entryType === "store" && ["artist", "community", "brand"].includes(audience) ? ` / ${audience}` : ""}` : "Website",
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
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) e.email = "Enter a valid email.";
    if (!values.organization.trim()) e.organization = "Enter your organization.";
    if (!values.enquiryType) e.enquiryType = "Choose an enquiry type.";
    if (values.problem.trim().length < 20) e.problem = "Add a little more detail (at least 20 characters).";
    if (!values.consent) e.consent = "Please confirm that we may use your details to respond.";
    return e;
  };

  const validateField = (field: Field) => {
    const e = validate();
    setErrors((prev) => ({ ...prev, [field]: e[field] }));
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (loading) return;
    const e = validate();
    setErrors(e);
    setAttempt((n) => n + 1);
    if (Object.keys(e).length > 0) return;
    const ref = `PA-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setLoading(true);
    setSubmitError("");
    try {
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
    if (error) {
      setSubmitError("Something went wrong — please try again or reach us on WhatsApp.");
      return;
    }
    setReference(ref);
    setSubmitted(true);
    } catch {
      setSubmitError("We could not confirm receipt. Contact us by email or WhatsApp, or try again.");
    } finally {
      setLoading(false);
    }
  };

  const errorList = useMemo(() => Object.entries(errors).filter(([, v]) => v), [errors]);

  return (
    <StudioPage
      title="Contact · PlotArmour"
      description="Discuss business advisory, managed operations, custom software, websites, storefronts, partnerships or bulk merchandise."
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
            <h1 className="max-w-2xl font-display text-[clamp(2.2rem,5.5vw,3.75rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink">
              Tell us about your business.
            </h1>
            <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-subtle">
              Tell us the business problem and what you want customers or staff to be able to do.
              We’ll review it and reply by email about fit and next steps. If you’re outside India, include your country or time zone and any delivery destination in the summary.
            </p>

            {submitted ? (
              <div className="mt-8 max-w-xl rounded-lg border border-engineering/25 bg-engineering/10 p-7">
                <span className="grid h-10 w-10 place-items-center rounded-md border border-engineering/30 text-engineering">
                  <Check className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-xl font-semibold text-ink">Enquiry received</h2>
                <p className="mt-2 text-sm leading-relaxed text-subtle">
                  Your reference is{" "}
                  <span className="font-mono text-ink">{reference}</span>. Your submission was accepted. Keep this reference if you need to follow up.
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
                  <TextField id="f-email" label="Email" type="email" required value={values.email} onChange={(v) => set("email", v)} onBlur={() => validateField("email")} error={errors.email} />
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
                    placeholder={entryType === "keystone" ? "Tell us what is changing in your business, which process or decision needs attention, and what a good outcome would be." : entryType === "software" ? "Which workflow would you start with? Tell us how it works today." : entryType === "website" ? "What should visitors be able to do? Include your current website if you have one." : entryType === "partner" ? "Who are your customers, and what new service might they pay for?" : entryType === "store" ? (audience === "artist" ? "Tell us about the release, audience, artwork rights and timing." : audience === "community" ? "Who is the drop for? Share the group, estimated quantity and when you need it." : audience === "brand" ? "Tell us about your product range, current sales and what you want us to handle." : "What are you selling, who is it for and when do you want to launch?") : entryType === "apparel" ? "Tell us the garment, quantity, delivery location and required date." : "What do you need, and what would a good outcome look like?"}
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
                        I agree that PlotArmour may use these details to respond to this enquiry. <Link to="/privacy" className="underline underline-offset-4">Privacy notice.</Link>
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
            <p className="mt-4 px-1 text-[13px] leading-relaxed text-subtle">
              For a project, message us on WhatsApp:{" "}
              <a href={whatsappLink("Hi PlotArmour, I would like to discuss a project.")} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
                {WHATSAPP_DISPLAY}
              </a>
              .
            </p>
            <p className="mt-2 px-1 text-[13px] leading-relaxed text-subtle">
              Prefer email? Reach the team at{" "}
              <a href={`mailto:${SALES_EMAIL}?subject=PlotArmour%20Studio%20enquiry`} className="text-ink underline underline-offset-4">
                {SALES_EMAIL}
              </a>
              .
            </p>
            <p className="my-5 px-1 text-sm text-subtle">Buying apparel or kits? <a href="https://merch.plotarmour.in/order" className="text-ink underline underline-offset-4">Request a bulk merch quote.</a></p>
            <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
              <p className="mono-label">Talent & programs</p>
              <h2 className="mt-3 font-display text-lg font-semibold text-ink">Looking to build with us?</h2>
              <p className="mt-2 text-sm leading-relaxed text-subtle">
                Internships, fellowships, and the wider builder network have their own path — with
                their own application and consent.
              </p>
              <ApplyMenu variant="secondary" align="end" className="mt-5 w-full" />
            </div>
          </aside>
        </div>
      </section>
    </StudioPage>
  );
}
