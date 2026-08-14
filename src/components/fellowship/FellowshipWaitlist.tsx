import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, AlertCircle } from "lucide-react";
import {
  ErrorSummary,
  FieldError,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/forms/Fields";
import { FELLOWSHIP_TRACKS } from "@/content/studio";
import { insertWaitlist } from "@/lib/supabase";

/**
 * Fellowship interest register. Its own form and its own consent — it must not
 * share either with the venture enquiry (PRD §15.5). Kept deliberately short:
 * every additional required field costs registrations.
 */

type Field = "name" | "email" | "track" | "consent";
type Errors = Partial<Record<Field, string>>;

const STAGES = ["First year", "Second year", "Pre-final year", "Final year", "Graduated", "Working"];

export function FellowshipWaitlist() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    track: "",
    stage: "",
    work: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const set = (key: keyof typeof values, value: string | boolean) =>
    setValues((v) => ({ ...v, [key]: value }));

  const validate = (): Errors => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "Enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) e.email = "Enter a valid email.";
    if (!values.track) e.track = "Choose the track you're closest to.";
    if (!values.consent) e.consent = "Please agree to be contacted about the Fellowship.";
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
    setLoading(true);
    setSubmitError("");
    const { error } = await insertWaitlist({
      name: values.name.trim(),
      email: values.email.trim(),
      track: values.track,
      stage: values.stage || undefined,
      work: values.work.trim() || undefined,
    });
    setLoading(false);
    if (error) {
      // Duplicate registration — treat as success so UX is clean
      if (error.code === "23505") {
        setSubmitted(true);
        return;
      }
      setSubmitError("Something went wrong — please try again or email career.theplotarmour@gmail.com.");
      return;
    }
    setSubmitted(true);
  };

  const errorList = useMemo(() => Object.entries(errors).filter(([, v]) => v), [errors]);

  return (
    <div id="waitlist" className="mt-12 scroll-mt-24 border-t border-[var(--hairline)] pt-10">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:gap-12">
        <div>
          <div className="mb-8 rounded-lg border border-engineering/20 bg-engineering/5 p-6 max-w-xl">
            <h3 className="font-display text-lg font-semibold text-ink">Start Learning Directly</h3>
            <p className="mt-2 text-sm leading-relaxed text-subtle">
              You no longer need to wait on the waitlist. You can create a free builder account immediately to enter the workspace dashboard, select your track, and start working on the curriculum today.
            </p>
            <Link to="/auth" className="studio-button studio-button-primary mt-4 inline-flex">
              Create Account & Start Fellowship <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
            Or Register for Cohort Updates
          </h2>
          <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-subtle">
            Prefer to wait for official cohort dates? Register your email once and we'll write to you with the track details, the commitments, and registration deadlines.
          </p>

          {submitted ? (
            <div className="mt-8 max-w-xl rounded-lg border border-engineering/25 bg-engineering/10 p-7">
              <span className="grid h-10 w-10 place-items-center rounded-md border border-engineering/30 text-engineering">
                <Check className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">You're on the list.</h3>
              <p className="mt-2 text-sm leading-relaxed text-subtle">
                We'll write to you when the first cohort is dated — with the track detail, the
                commitment, and the deadline. We use your details only for Fellowship updates.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-subtle">
                The internship is open now and is the fastest route in — most fellows will come from it.
              </p>
              <Link to="/intern" className="studio-button studio-button-secondary mt-6">
                See open internship tracks <ArrowRight className="h-4 w-4" />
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

              <div className="grid gap-5">
                <TextField
                  id="f-name"
                  label="Name"
                  required
                  value={values.name}
                  onChange={(v) => set("name", v)}
                  onBlur={() => validateField("name")}
                  error={errors.name}
                />
                <TextField
                  id="f-email"
                  label="Email"
                  type="email"
                  required
                  value={values.email}
                  onChange={(v) => set("email", v)}
                  onBlur={() => validateField("email")}
                  error={errors.email}
                />
                <SelectField
                  id="f-track"
                  label="Track you're closest to"
                  required
                  value={values.track}
                  onChange={(v) => set("track", v)}
                  onBlur={() => validateField("track")}
                  error={errors.track}
                  options={FELLOWSHIP_TRACKS.map((t) => t.name)}
                  placeholder="Choose one"
                />
                <SelectField
                  id="f-stage"
                  label="Where you are"
                  hint="Optional"
                  value={values.stage}
                  onChange={(v) => set("stage", v)}
                  options={STAGES}
                  placeholder="Prefer not to say"
                />
                <TextAreaField
                  id="f-work"
                  label="Something you've built"
                  hint="Optional"
                  rows={3}
                  value={values.work}
                  onChange={(v) => set("work", v)}
                  placeholder="A link or two lines. Shipped work counts for more than credentials here."
                />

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
                      I agree that PlotArmour Studio may email me about the Fellowship. We don't share
                      these details onward, and this is separate from the Studio newsletter.
                    </span>
                  </label>
                  {errors.consent && <FieldError id="f-consent-err">{errors.consent}</FieldError>}
                </div>

                <button type="submit" disabled={loading} className="studio-button studio-button-primary self-start disabled:opacity-60">
                  {loading ? "Registering…" : <>Register interest <ArrowRight className="h-4 w-4" /></>}
                </button>
              </div>
            </form>
          )}
        </div>

        <aside className="lg:pt-4">
          <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
            <p className="mono-label">Don't want to wait</p>
            <h3 className="mt-3 font-display text-lg font-semibold text-ink">
              The internship is open today.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-subtle">
              It is the same work on the same ventures, and it is the strongest signal we have when
              selecting the first fellowship cohort.
            </p>
            <Link to="/intern" className="studio-button studio-button-secondary mt-5 w-full">
              Apply to the internship <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-4 px-1 text-[13px] leading-relaxed text-subtle">
            Questions about the Fellowship? Write to{" "}
            <a
              href="mailto:career.theplotarmour@gmail.com"
              className="text-ink underline underline-offset-4"
            >
              career.theplotarmour@gmail.com
            </a>
            .
          </p>
        </aside>
      </div>
    </div>
  );
}
