import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import {
  ErrorSummary,
  FieldError,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/forms/Fields";
import { FELLOWSHIP_TRACKS, STUDIO } from "@/content/studio";

/**
 * Fellowship interest register. Its own form and its own consent — it must not
 * share either with the venture enquiry (PRD §15.5). Kept deliberately short:
 * every additional required field costs registrations.
 *
 * Submitting hands off to `STUDIO.fellowshipWaitlistForm` when that Google Form
 * URL is set; until it is, it opens a prefilled mail draft to the careers inbox
 * so a registration reaches a person either way.
 */

type Field = "name" | "email" | "track" | "consent";
type Errors = Partial<Record<Field, string>>;

const STAGES = ["First year", "Second year", "Pre-final year", "Final year", "Graduated", "Working"];

interface WaitlistValues {
  name: string;
  email: string;
  track: string;
  stage: string;
  work: string;
}

/** Prefilled mail draft used until the Google Form URL is configured. */
function mailHandoff(v: WaitlistValues): string {
  const body = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Track: ${v.track}`,
    `Where they are: ${v.stage || "Not given"}`,
    "",
    "Something they've built:",
    v.work.trim() || "Not given",
  ].join("\n");
  return `mailto:${STUDIO.careerEmail}?subject=${encodeURIComponent(
    `Fellowship waitlist — ${v.name}`,
  )}&body=${encodeURIComponent(body)}`;
}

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

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    setAttempt((n) => n + 1);
    if (Object.keys(e).length > 0) return;
    if (STUDIO.fellowshipWaitlistForm) {
      window.open(STUDIO.fellowshipWaitlistForm, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailHandoff(values);
    }
    setSubmitted(true);
  };

  const errorList = useMemo(() => Object.entries(errors).filter(([, v]) => v), [errors]);

  return (
    <div id="waitlist" className="mt-12 scroll-mt-24 border-t border-[var(--hairline)] pt-10">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:gap-12">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
            Register for the first cohort
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-subtle">
            The Fellowship opens when the first cohort is dated. Register once and we'll write to you
            when applications open — with the track detail, the commitment, and the deadline.
          </p>

          {submitted ? (
            <div className="mt-8 max-w-xl rounded-lg border border-engineering/25 bg-engineering/10 p-7">
              <span className="grid h-10 w-10 place-items-center rounded-md border border-engineering/30 text-engineering">
                <Check className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                {STUDIO.fellowshipWaitlistForm ? "One step left" : "Almost there"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-subtle">
                {STUDIO.fellowshipWaitlistForm ? (
                  <>
                    We've opened the registration form in a new tab — finish there and you're on the
                    list. If it didn't open,{" "}
                    <a
                      href={STUDIO.fellowshipWaitlistForm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline underline-offset-4"
                    >
                      open it here
                    </a>
                    .
                  </>
                ) : (
                  <>
                    We've opened a prefilled email to our careers inbox — send it and you're on the
                    list. If nothing opened, mail your details to{" "}
                    <a
                      href={`mailto:${STUDIO.careerEmail}`}
                      className="text-ink underline underline-offset-4"
                    >
                      {STUDIO.careerEmail}
                    </a>
                    .
                  </>
                )}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-subtle">
                We use your details only for Fellowship updates, and you can ask us to remove them at
                any time.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-subtle">
                The internship is open now and is the fastest route in — most fellows will come from
                it.
              </p>
              <Link to="/intern" className="studio-button studio-button-secondary mt-6">
                See open internship tracks <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-8 max-w-xl">
              <ErrorSummary entries={errorList} attempt={attempt} />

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

                <button type="submit" className="studio-button studio-button-primary self-start">
                  Register interest <ArrowRight className="h-4 w-4" />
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
