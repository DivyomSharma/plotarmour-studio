import { useMemo, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, AlertCircle, FileText } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import {
  DateField,
  ErrorSummary,
  FieldError,
  LocationField,
  SelectField,
  TextField,
} from "@/components/forms/Fields";
import { insertAgreement } from "@/lib/supabase";
import { INTERN_POSITIONS as POSITIONS, departmentForPosition, roleForPosition } from "@/lib/intern";

type Field =
  | "fullName"
  | "email"
  | "phoneNumber"
  | "location"
  | "position"
  | "department"
  | "startDate"
  | "endDate"
  | "workMode"
  | "signedName"
  | "termsConfirmed"
  | "ipConfirmed";

type Errors = Partial<Record<Field, string>>;

export default function InternshipAgreement() {
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    location: "",
    position: "",
    department: "",
    startDate: "",
    endDate: "",
    workMode: "",
    signedName: "",
    termsConfirmed: false,
    ipConfirmed: false,
  });

  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const [attempt, setAttempt] = useState(0);

  // Fields that call onChange then onBlur synchronously in the same handler
  // (e.g. DateField's onSelect) would otherwise have onBlur's validation read
  // the pre-update value from the `values` closure. This ref stays current
  // the instant `set()` runs, before React commits the re-render.
  const valuesRef = useRef(values);
  const set = (key: keyof typeof values, value: string | boolean) => {
    valuesRef.current = { ...valuesRef.current, [key]: value };
    setValues(valuesRef.current);
  };

  const validate = (v: typeof values = valuesRef.current): Errors => {
    const e: Errors = {};
    if (!v.fullName.trim()) e.fullName = "Enter your full name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) e.email = "Enter a valid email address.";
    if (!v.phoneNumber.trim()) e.phoneNumber = "Enter your phone number.";
    if (!v.location.trim()) e.location = "Enter your location.";
    if (!v.position) e.position = "Select your offered position.";
    if (!v.department) e.department = "Select your department.";
    if (!v.startDate) e.startDate = "Select your start date.";
    if (!v.endDate) e.endDate = "Select your end date.";
    if (!v.workMode) e.workMode = "Select your work mode.";
    if (!v.signedName.trim()) e.signedName = "Enter your full legal name as digital signature.";
    if (v.signedName.trim().toLowerCase() !== v.fullName.trim().toLowerCase() && v.signedName.trim().length > 0) {
      e.signedName = "Digital signature must match your full name exactly.";
    }
    if (!v.termsConfirmed) e.termsConfirmed = "Confirm acceptance of the internship terms.";
    if (!v.ipConfirmed) e.ipConfirmed = "Confirm acceptance of the IP and confidentiality terms.";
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

    const ref = `PA-OFFER-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setLoading(true);
    setSubmitError("");

    const { error } = await insertAgreement({
      full_name: values.fullName.trim(),
      email: values.email.trim(),
      phone_number: values.phoneNumber.trim(),
      location: values.location.trim(),
      position: values.position,
      department: values.department,
      start_date: values.startDate,
      end_date: values.endDate,
      work_mode: values.workMode,
      signed_name: values.signedName.trim(),
      reference_no: ref,
    });

    setLoading(false);
    if (error) {
      console.error("[agreement-submit] supabase error:", error);
      setSubmitError(
        `Something went wrong — please try again or reach the careers team directly. (${error.code}: ${error.message})`,
      );
      return;
    }

    setReference(ref);
    setSubmitted(true);
  };

  // Only surface errors after a real submit attempt — not while the visitor
  // is still tabbing through the form on first pass.
  const displayErrors = attempt > 0 ? errors : {};
  const errorList = useMemo(() => Object.entries(displayErrors).filter(([, v]) => v), [displayErrors]);
  const selectedRole = useMemo(() => roleForPosition(values.position), [values.position]);
  const terms = selectedRole?.agreementTerms;

  return (
    <StudioPage
      title="Internship Agreement · PlotArmour Studio"
      description="Formally accept and sign your PlotArmour Studio internship terms."
      path="/intern/agreement"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Internships", href: "/intern" },
        { label: "Agreement", href: "/intern/agreement" },
      ]}
    >
      <section className="container-wide py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="mono-label">Agreement Form</p>
            <h1 className="mt-4 max-w-2xl font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
              Internship Agreement
            </h1>
            <p className="mt-4 text-base leading-relaxed text-subtle">
              Please complete this form to formally accept and confirm your understanding of the internship details and terms with PlotArmour Studio.
            </p>

            {submitted ? (
              <div className="mt-8 max-w-xl rounded-lg border border-engineering/25 bg-engineering/10 p-7">
                <span className="grid h-10 w-10 place-items-center rounded-md border border-engineering/30 text-engineering">
                  <Check className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-xl font-semibold text-ink">Agreement Signed</h2>
                <p className="mt-2 text-sm leading-relaxed text-subtle">
                  Your signed agreement has been successfully recorded under reference ID{" "}
                  <span className="font-mono text-ink">{reference}</span>. 
                </p>
                <p className="mt-3 text-sm leading-relaxed text-subtle">
                  A copy of your signed <strong className="font-semibold text-ink">Internship Offer Letter</strong> is compiling and will arrive in your inbox shortly. Please check your spam folder if it doesn't arrive in the next few minutes.
                </p>
                <Link to="/intern" className="studio-button studio-button-secondary mt-6">
                  Back to Internship Overview
                </Link>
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

                <div className="grid gap-6">
                  {/* Section 1: Intern Details */}
                  <div className="border-b border-[var(--hairline)] pb-6">
                    <h2 className="font-display text-lg font-semibold text-ink mb-4">SECTION 1: Intern Details</h2>
                    <div className="grid gap-5">
                      <TextField id="f-fullName" label="Full Name" required value={values.fullName} onChange={(v) => set("fullName", v)} onBlur={() => validateField("fullName")} error={displayErrors.fullName} />
                      <TextField id="f-email" label="Email Address" type="email" required value={values.email} onChange={(v) => set("email", v)} onBlur={() => validateField("email")} error={displayErrors.email} />
                      <TextField id="f-phoneNumber" label="Phone Number" required value={values.phoneNumber} onChange={(v) => set("phoneNumber", v)} onBlur={() => validateField("phoneNumber")} error={displayErrors.phoneNumber} />
                      <LocationField id="f-location" label="Location" required value={values.location} onChange={(v) => set("location", v)} onBlur={() => validateField("location")} error={displayErrors.location} />

                      <SelectField
                        id="f-position"
                        label="Internship Position Offered"
                        required
                        value={values.position}
                        onChange={(v) => {
                          set("position", v);
                          set("department", departmentForPosition(v));
                        }}
                        onBlur={() => validateField("position")}
                        error={displayErrors.position}
                        options={POSITIONS}
                        placeholder="Choose one"
                      />

                      <div>
                        <label htmlFor="f-department" className="block text-[13px] font-medium text-ink mb-1.5">
                          Department <span className="text-red-500">*</span>
                          <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Auto-selected from position</span>
                        </label>
                        <input
                          id="f-department"
                          readOnly
                          value={values.department}
                          placeholder="Choose a position first"
                          className="w-full cursor-not-allowed rounded-md border border-[var(--hairline-strong)] bg-surface-1/60 px-3.5 py-2.5 text-sm text-subtle placeholder:text-subtle"
                        />
                        {displayErrors.department && <FieldError id="f-department-err">{displayErrors.department}</FieldError>}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <DateField id="f-startDate" label="Start Date" required value={values.startDate} onChange={(v) => set("startDate", v)} onBlur={() => validateField("startDate")} error={displayErrors.startDate} />
                        <DateField id="f-endDate" label="End Date" required value={values.endDate} onChange={(v) => set("endDate", v)} onBlur={() => validateField("endDate")} error={displayErrors.endDate} />
                      </div>

                      <SelectField
                        id="f-workMode"
                        label="Work Mode"
                        required
                        value={values.workMode}
                        onChange={(v) => set("workMode", v)}
                        onBlur={() => validateField("workMode")}
                        error={displayErrors.workMode}
                        options={["Remote", "Hybrid"]}
                        placeholder="Choose one"
                      />
                    </div>
                  </div>

                  {/* Section 2: Confirmation */}
                  <div>
                    <h2 className="font-display text-lg font-semibold text-ink mb-4">SECTION 2: Confirmation</h2>
                    <div className="grid gap-5">
                      <div>
                        <label className="flex items-start gap-2.5 text-[13px] leading-snug text-subtle">
                          <input
                            id="f-termsConfirmed"
                            type="checkbox"
                            checked={values.termsConfirmed}
                            onChange={(e) => set("termsConfirmed", e.target.checked)}
                            onBlur={() => validateField("termsConfirmed")}
                            aria-invalid={!!displayErrors.termsConfirmed}
                            className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
                          />
                          <span>
                            I confirm that I have read and understood the internship terms shown alongside this form and agree to comply with all conditions stated there. <span className="text-red-500">*</span>
                          </span>
                        </label>
                        {displayErrors.termsConfirmed && <FieldError id="f-termsConfirmed-err">{displayErrors.termsConfirmed}</FieldError>}
                      </div>

                      <div>
                        <label className="flex items-start gap-2.5 text-[13px] leading-snug text-subtle">
                          <input
                            id="f-ipConfirmed"
                            type="checkbox"
                            checked={values.ipConfirmed}
                            onChange={(e) => set("ipConfirmed", e.target.checked)}
                            onBlur={() => validateField("ipConfirmed")}
                            aria-invalid={!!displayErrors.ipConfirmed}
                            className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
                          />
                          <span>
                            I agree that all work created during the internship belongs exclusively to PlotArmour Studio and will remain confidential. <span className="text-red-500">*</span>
                          </span>
                        </label>
                        {displayErrors.ipConfirmed && <FieldError id="f-ipConfirmed-err">{displayErrors.ipConfirmed}</FieldError>}
                      </div>

                      <TextField
                        id="f-signedName"
                        label="Digital Signature"
                        hint="Type your full legal name as digital signature"
                        required
                        value={values.signedName}
                        onChange={(v) => set("signedName", v)}
                        onBlur={() => validateField("signedName")}
                        error={displayErrors.signedName}
                      />
                    </div>
                  </div>

                  <button type="submit" disabled={loading} className="studio-button studio-button-primary self-start disabled:opacity-60 mt-4">
                    {loading ? "Signing Agreement…" : <>Sign Internship Agreement <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div>
              <h2 className="font-display text-lg font-semibold text-ink mb-4">Internship Terms</h2>
              <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5 space-y-4 text-[13px] leading-relaxed text-subtle">
                <div>
                  <strong className="text-ink block mb-1">Internship Nature:</strong>
                  <ul className="list-disc list-inside pl-1 space-y-1">
                    {(terms?.natureBullets ?? [
                      "This internship is for training and skill development purposes only.",
                      "It does not constitute employment and does not guarantee a job offer.",
                      "This internship is unpaid. Performance-based incentives or extensions are at the sole discretion of the Studio.",
                    ]).map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>

                {terms && (
                  <>
                    <div>
                      <strong className="text-ink block mb-1">Compensation:</strong>
                      <p>{terms.compensation}</p>
                    </div>
                    <div>
                      <strong className="text-ink block mb-1">Role Structure:</strong>
                      <p>{terms.roleStructure}</p>
                    </div>
                    <div>
                      <strong className="text-ink block mb-1">Reporting:</strong>
                      <p>{terms.reporting}</p>
                    </div>
                    <div className="rounded-md border border-ink/15 bg-ink/[0.03] p-3.5">
                      <strong className="text-ink block mb-1">Closed Client — Read Carefully:</strong>
                      <p>{terms.closedClient}</p>
                    </div>
                    <div>
                      <strong className="text-ink block mb-1">Client Attribution:</strong>
                      <p>{terms.attribution}</p>
                    </div>
                    <div>
                      <strong className="text-ink block mb-1">Payment:</strong>
                      <p>{terms.payment}</p>
                    </div>
                  </>
                )}

                <div>
                  <strong className="text-ink block mb-1">Confidentiality & Intellectual Property:</strong>
                  <p>All work, designs, code, strategies, and materials created during the internship remain the exclusive property of PlotArmour Studio. You agree to maintain strict confidentiality of all internal data during and after your term.</p>
                </div>
                <div>
                  <strong className="text-ink block mb-1">Internship Handbook:</strong>
                  <p>PlotArmour will provide the Intern with an Internship Handbook for the duration of the internship, covering operational guidelines, processes, and role-specific instructions. The Intern is expected to read, understand, and follow the applicable guidelines throughout the internship.</p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] mb-4">
                <FileText className="h-5 w-5 text-ink" />
              </div>
              <h3 className="font-display text-base font-semibold text-ink">Acceptance Protocol</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-subtle">
                By signing this agreement, you trigger the automated compilation of your official Internship Offer Letter. The finalized document will be emailed to your inbox as record.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </StudioPage>
  );
}
