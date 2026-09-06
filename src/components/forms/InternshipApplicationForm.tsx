'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, Check } from 'lucide-react';
import Link from '@/components/RouterLink';
import { roleTracks } from '@/lib/intern';
import { insertInternshipApplication } from '@/lib/supabase';
import {
  DateField,
  ErrorSummary,
  FieldError,
  LocationField,
  SelectField,
  TextAreaField,
  TextField,
} from '@/components/forms/Fields';

const CAREERS_EMAIL = 'career.theplotarmour@gmail.com';

type Field =
  | 'name'
  | 'email'
  | 'phone'
  | 'location'
  | 'track'
  | 'experience'
  | 'timeline'
  | 'consent';
type Errors = Partial<Record<Field, string>>;

/**
 * Native internship application. Writes straight to Supabase — the anon role
 * may insert and nothing else, so nothing here can read another applicant back.
 */
export function InternshipApplicationForm() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    track: '',
    portfolio: '',
    linkedin: '',
    github: '',
    experience: '',
    timeline: '',
    startDate: '',
    weeklyHours: '',
    whyStudio: '',
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [reference, setReference] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof typeof values, value: string | boolean) =>
    setValues((v) => ({ ...v, [key]: value }));

  const validate = (): Errors => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = 'Enter your name.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) e.email = 'Enter a valid email.';
    if (!values.phone.trim()) e.phone = 'Enter a phone number.';
    if (!values.location.trim()) e.location = 'Enter your location.';
    if (!values.track) e.track = 'Choose the role you want.';
    if (values.experience.trim().length < 20)
      e.experience = 'Tell us a little more about what you have built (at least 20 characters).';
    if (!values.timeline.trim()) e.timeline = 'Tell us your preferred duration.';
    if (!values.consent) e.consent = 'Please agree to be contacted about your application.';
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
    setSubmitError('');
    // ponytail: temp diagnostic — remove once root cause is confirmed
    console.log('[intern-submit] supabase url set:', !!import.meta.env.VITE_SUPABASE_URL);
    console.log('[intern-submit] supabase key set:', !!import.meta.env.VITE_SUPABASE_ANON_KEY);
    const { error } = await insertInternshipApplication({
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      location: values.location.trim(),
      track: values.track,
      portfolio: values.portfolio.trim() || undefined,
      linkedin: values.linkedin.trim() || undefined,
      github: values.github.trim() || undefined,
      experience: values.experience.trim(),
      timeline: values.timeline.trim(),
      start_date: values.startDate.trim() || undefined,
      weekly_hours: values.weeklyHours.trim() || undefined,
      why_studio: values.whyStudio.trim() || undefined,
      consent: values.consent,
    });
    setLoading(false);

    if (error) {
      // ponytail: temp diagnostic log — remove once root cause is confirmed
      console.error('[intern-submit] supabase error:', error);
      setSubmitError(
        `We couldn't submit that — please try again, or email your application to ${CAREERS_EMAIL}. (${error.code}: ${error.message})`,
      );
      return;
    }

    setReference(`PA-INT-${Date.now().toString(36).toUpperCase().slice(-6)}`);
    setSubmitted(true);
  };

  const errorList = useMemo(() => Object.entries(errors).filter(([, v]) => v), [errors]);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-engineering/25 bg-engineering/10 p-7 md:p-8">
        <span className="grid h-10 w-10 place-items-center rounded-md border border-engineering/30 text-engineering">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-4 font-display text-2xl leading-none text-white">Application received</h3>
        <p className="mt-4 text-sm leading-relaxed text-[#bcc3cc]">
          Your reference is <span className="font-mono text-white">{reference}</span>. Quote it if you
          write to us. We review every application against the builds that are actually running, and
          reply to the ones that fit.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[#bcc3cc]">
          We use your details only to assess this application.
        </p>
        <Link href="/team" className="studio-button studio-button-secondary mt-6">
          Meet the team <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
      <ErrorSummary entries={errorList} attempt={attempt} />
      {submitError && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {submitError}
        </div>
      )}

      <div className="grid gap-5">
        <TextField
          id="f-name"
          label="Full name"
          required
          value={values.name}
          onChange={(v) => set('name', v)}
          onBlur={() => validateField('name')}
          error={errors.name}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="f-email"
            label="Email"
            type="email"
            required
            value={values.email}
            onChange={(v) => set('email', v)}
            onBlur={() => validateField('email')}
            error={errors.email}
          />
          <TextField
            id="f-phone"
            label="Phone"
            required
            value={values.phone}
            onChange={(v) => set('phone', v)}
            onBlur={() => validateField('phone')}
            error={errors.phone}
          />
        </div>
        <LocationField
          id="f-location"
          label="Location"
          required
          value={values.location}
          onChange={(v) => set('location', v)}
          onBlur={() => validateField('location')}
          error={errors.location}
        />
        <SelectField
          id="f-track"
          label="Which role are you applying for?"
          required
          value={values.track}
          onChange={(v) => set('track', v)}
          onBlur={() => validateField('track')}
          error={errors.track}
          options={roleTracks}
          placeholder="Choose a role"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="f-linkedin"
            label="LinkedIn"
            hint="Optional"
            value={values.linkedin}
            onChange={(v) => set('linkedin', v)}
            placeholder="https://linkedin.com/in/…"
          />
          <TextField
            id="f-portfolio"
            label="Portfolio"
            hint="Optional"
            value={values.portfolio}
            onChange={(v) => set('portfolio', v)}
            placeholder="https://"
          />
        </div>
        <TextField
          id="f-github"
          label="GitHub"
          hint="Optional — where relevant"
          value={values.github}
          onChange={(v) => set('github', v)}
          placeholder="https://github.com/…"
        />
        <TextAreaField
          id="f-experience"
          label="Tell us what you can actually contribute"
          required
          rows={4}
          value={values.experience}
          onChange={(v) => set('experience', v)}
          onBlur={() => validateField('experience')}
          error={errors.experience}
          placeholder="A project, a repo, a design file, a campaign, a deal you closed — shipped work counts for more than credentials here."
        />
        <div className="grid gap-5 md:grid-cols-3">
          <TextField
            id="f-timeline"
            label="Duration"
            required
            value={values.timeline}
            onChange={(v) => set('timeline', v)}
            onBlur={() => validateField('timeline')}
            error={errors.timeline}
            placeholder="e.g. 3 months"
          />
          <DateField
            id="f-start-date"
            label="Start date"
            hint="Optional"
            value={values.startDate}
            onChange={(v) => set('startDate', v)}
          />
          <TextField
            id="f-weekly-hours"
            label="Hours / week"
            hint="Optional"
            value={values.weeklyHours}
            onChange={(v) => set('weeklyHours', v)}
            placeholder="e.g. ~20"
          />
        </div>
        <TextAreaField
          id="f-why-studio"
          label="Why PlotArmour Studio?"
          hint="Optional"
          rows={3}
          value={values.whyStudio}
          onChange={(v) => set('whyStudio', v)}
        />

        <div>
          <label className="flex items-start gap-2.5 text-[13px] leading-snug text-[#bcc3cc]">
            <input
              id="f-consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => set('consent', e.target.checked)}
              onBlur={() => validateField('consent')}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? 'f-consent-err' : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 accent-white"
            />
            <span>
              I agree that PlotArmour Studio may use these details to assess my internship
              application. We don't share them onward.
            </span>
          </label>
          {errors.consent && <FieldError id="f-consent-err">{errors.consent}</FieldError>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="studio-button studio-button-primary self-start disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? 'Submitting…' : 'Submit application'}
          {!loading && <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
    </form>
  );
}
