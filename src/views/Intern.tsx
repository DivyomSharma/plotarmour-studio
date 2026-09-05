'use client';

import { motion } from 'framer-motion';
import { useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, Check, FileText, LineChart, ShieldCheck, Users } from 'lucide-react';
import Link from '@/components/RouterLink';
import { Eyebrow as PageEyebrow } from '@/components/Eyebrow';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/site/SiteHeader';
import { roleTracks } from '@/lib/intern';
import { insertInternshipApplication } from '@/lib/supabase';
import { FUTURE_INTERNSHIP_TRACKS, INTERNSHIP_ROLES, VENTURES } from '@/content/studio';
import {
  ErrorSummary,
  FieldError,
  SelectField,
  TextAreaField,
  TextField,
} from '@/components/forms/Fields';

const CAREERS_EMAIL = 'career.theplotarmour@gmail.com';

const transition = { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const };

const internshipSignals = [
  {
    title: 'Project-based work',
    copy: 'Contribute to real products, systems, and brand execution instead of placeholder tasks.',
  },
  {
    title: 'Structured guidance',
    copy: 'Operate with clear expectations, feedback loops, and defined execution standards.',
  },
  {
    title: 'Paid execution',
    copy: 'Compensation is determined by role, experience, project scope, and duration.',
  },
  {
    title: 'Remote by design',
    copy: 'The setup is built to work asynchronously while still keeping accountability high.',
  },
];

const executionSequence = ['Brief', 'Work', 'Review', 'Iterate', 'Ship'];

const workOnCategories = [
  {
    title: 'Client Work',
    copy: 'Websites, digital products, branding, marketing systems, and business solutions for external clients.',
  },
  {
    title: 'PlotArmour Ventures',
    copy: `${VENTURES.map((v) => v.name).join(', ')} — building products across the ecosystem.`,
  },
  {
    title: 'Studio Systems',
    copy: 'Internal tools, research, growth systems, documentation, and operational infrastructure.',
  },
];

const whoShouldApply = [
  'People who learn quickly',
  'People who take ownership',
  'People who can work independently',
  'People comfortable with ambiguity',
  'People who communicate clearly',
  'People who finish things',
  'People interested in building businesses or products',
  'People who can show actual work',
];

const studioValues = [
  { title: 'Ownership', copy: 'Take responsibility for the output, not just the task.' },
  { title: 'Clarity', copy: "Communicate what you're doing, what is blocked, and what happens next." },
  { title: 'Speed', copy: 'Move quickly without sacrificing the quality of the work.' },
  { title: 'Curiosity', copy: 'Understand the problem before jumping into execution.' },
  { title: 'Reliability', copy: 'If you commit to something, deliver it.' },
  { title: 'Taste', copy: 'Whether writing, designing, coding, or selling — quality matters.' },
];

const journey = [
  { step: 'Apply', detail: "Tell us about yourself, what you can do, and what you've built." },
  { step: 'Review', detail: 'We review applications based on capability, fit, and evidence of work.' },
  { step: 'Conversation', detail: 'A short discussion about your skills, expectations, and potential project fit.' },
  { step: 'Offer', detail: 'Selected candidates receive the role, scope, duration, and compensation details.' },
  { step: 'Execute', detail: 'Join the project, contribute, and ship.' },
  { step: 'Review', detail: 'Receive structured feedback throughout the internship and at completion.' },
];

const outcomes = [
  { icon: FileText, title: 'Offer Letter', copy: 'Formal onboarding documentation for selected applicants.' },
  { icon: ShieldCheck, title: 'Structured Agreement', copy: 'Clear terms, role expectations, and delivery context.' },
  { icon: LineChart, title: 'Performance Review', copy: 'Feedback based on execution quality, consistency, and output.' },
  { icon: Users, title: 'Completion Certificate', copy: 'Issued on successful completion with verification context.' },
];

const softBenefits = [
  'Real project experience — active projects, not simulated assignments.',
  'Direct feedback from the people actually responsible for the project.',
  'Portfolio-worthy work, where client confidentiality allows and use is approved.',
  'Potential continuation for strong contributors. Employment is never guaranteed.',
];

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
function InternshipApplicationForm() {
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
        <TextField
          id="f-location"
          label="Location"
          required
          value={values.location}
          onChange={(v) => set('location', v)}
          onBlur={() => validateField('location')}
          error={errors.location}
          placeholder="City, country"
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
          <TextField
            id="f-start-date"
            label="Start date"
            hint="Optional"
            value={values.startDate}
            onChange={(v) => set('startDate', v)}
            placeholder="e.g. March 2027"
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

const Intern = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="studio-noise" />
      <SiteHeader />

      <section className="relative flex items-start pt-[76px]">
        <div className="container-studio relative z-10 grid gap-14 pb-20 pt-12 md:pt-16 lg:grid-cols-[minmax(0,1.05fr)_340px] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="max-w-4xl"
          >
            <PageEyebrow>Internships</PageEyebrow>
            <h1 className="max-w-4xl font-display text-[3.2rem] leading-[0.9] tracking-[-0.045em] text-white sm:text-[4.3rem] lg:text-[5.8rem] xl:text-[6.6rem]">
              Intern at the
              <br />
              execution layer.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c2c8d0] md:text-xl">
              Work on real client projects and PlotArmour ventures across business, design,
              development, and growth. Paid, remote, and project-based for 1–6 months.
            </p>

            <div className="studio-hero-actions mt-10">
              <a href="#apply" className="studio-button studio-button-primary">
                View Open Roles
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#how-it-works" className="studio-button studio-button-secondary">
                How It Works
              </a>
              <Link href="/team" className="studio-button studio-button-ghost">
                Meet the Team
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.12 }}
            className="group grid gap-4"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40">
              <img
                src="/assets/programs/internship.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="img-bw h-full w-full object-cover"
              />
            </div>
            <div className="studio-panel p-5">
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">Format</p>
              <p className="mt-3 font-display text-4xl leading-none text-white">Remote</p>
              <p className="mt-2 text-sm text-[#bcc3cc]">Built for distributed execution with clear briefs and review loops.</p>
            </div>
            <div className="studio-panel p-5">
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">Duration</p>
              <p className="mt-3 font-display text-4xl leading-none text-white">1-6 mo</p>
              <p className="mt-2 text-sm text-[#bcc3cc]">Project-led duration depending on role, fit, and current production needs.</p>
            </div>
            <div className="studio-panel p-5">
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">Compensation</p>
              <p className="mt-3 font-display text-4xl leading-none text-white">Paid</p>
              <p className="mt-2 text-sm text-[#bcc3cc]">Determined by role, experience, project scope, and duration.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-14 md:py-18">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="pb-8"
          >
            <PageEyebrow>Why This Internship</PageEyebrow>
            <h2 className="max-w-3xl font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
              Built around contribution, not filler.
            </h2>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {internshipSignals.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ ...transition, delay: Math.min(index * 0.05, 0.18) }}
                className="studio-panel p-6"
              >
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-5 font-display text-[1.8rem] leading-none text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-[#bcc3cc]">{item.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-14 md:py-18">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="studio-panel p-7 md:p-10"
          >
            <PageEyebrow>Not An Observation Internship</PageEyebrow>
            <h2 className="max-w-3xl font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
              You won't be here to watch.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#c2c8d0]">
              PlotArmour Studio operates at the execution layer. Interns contribute to active
              projects, ship deliverables, work with the people responsible for the outcome, and
              receive direct feedback throughout the engagement.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {executionSequence.map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs uppercase tracking-[0.22em] text-[#c2c8d0]">
                    {step}
                  </span>
                  {index < executionSequence.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-[#575e69]" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-14 md:py-18">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="pb-8"
          >
            <PageEyebrow>What You Could Work On</PageEyebrow>
            <h2 className="max-w-3xl font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
              Depending on your role and the current project pipeline.
            </h2>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-3">
            {workOnCategories.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ ...transition, delay: Math.min(index * 0.05, 0.18) }}
                className="studio-panel p-6"
              >
                <h3 className="font-display text-[1.6rem] leading-none text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-[#bcc3cc]">{item.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-14 md:py-18">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="grid gap-8 pb-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end"
          >
            <div>
              <PageEyebrow>Open Roles</PageEyebrow>
              <h2 className="font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
                Where you can plug into the Studio.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-[#c2c8d0]">
              We keep the team small and the roles practical. Apply only where you can contribute.
              Business development is currently the highest priority.
            </p>
          </motion.div>

          <div className="studio-panel divide-y divide-white/10">
            {INTERNSHIP_ROLES.map((role, index) => (
              <motion.div
                key={role.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...transition, delay: Math.min(index * 0.05, 0.2) }}
              >
                <Link
                  href={`/intern/${role.slug}`}
                  className="group grid gap-4 px-6 py-7 transition-colors duration-200 hover:bg-white/[0.03] md:grid-cols-[64px_minmax(0,1fr)_auto] md:items-center md:px-8"
                >
                  <p className="font-mono text-sm text-[#8f96a3]">{String(index + 1).padStart(2, '0')}</p>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[#8f96a3]">
                      {role.category}
                      {role.priority ? ` · ${role.priority}` : ''}
                    </p>
                    <h3 className="mt-2 font-display text-2xl leading-none text-white md:text-[1.9rem]">
                      {role.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#bcc3cc]">{role.pitch}</p>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7d8492]">
                      Remote · Paid · 1–6 Months
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-white/70 transition-colors duration-200 group-hover:text-white">
                    View role
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">Future Drives</p>
            <p className="mt-3 text-sm leading-relaxed text-[#8c95a1]">
              Not currently open — activated in future hiring drives.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {FUTURE_INTERNSHIP_TRACKS.map((track) => (
                <span
                  key={track}
                  className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8c95a1]"
                >
                  {track}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-14 md:py-18">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
          >
            <div>
              <PageEyebrow>Who Should Apply</PageEyebrow>
              <h2 className="font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
                You don't need to know everything. You do need to be useful.
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="studio-panel p-5">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[#8f96a3]">Technical / Design</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#bcc3cc]">
                    Projects, portfolios, GitHub, websites, or campaigns are more useful than a long résumé.
                  </p>
                </div>
                <div className="studio-panel p-5">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[#8f96a3]">Business Development</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#bcc3cc]">
                    Show us how you research, communicate, and think about a potential client.
                  </p>
                </div>
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {whoShouldApply.map((trait) => (
                <li key={trait} className="studio-panel flex items-center gap-3 p-4 text-sm text-[#c2c8d0]">
                  <Check className="h-4 w-4 shrink-0 text-engineering" />
                  {trait}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="relative py-14 md:py-18">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="pb-8"
          >
            <PageEyebrow>What We Value</PageEyebrow>
            <h2 className="max-w-3xl font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
              The standard applied to every role.
            </h2>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {studioValues.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ ...transition, delay: Math.min(index * 0.05, 0.18) }}
                className="studio-panel p-6"
              >
                <h3 className="font-display text-[1.6rem] leading-none text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-[#bcc3cc]">{item.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="relative scroll-mt-24 py-14 md:py-18">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="pb-8"
          >
            <PageEyebrow>Internship Flow</PageEyebrow>
            <h2 className="max-w-3xl font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
              A clear path from application to review.
            </h2>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
            {journey.map((item, index) => (
              <motion.article
                key={`${item.step}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ ...transition, delay: Math.min(index * 0.05, 0.2) }}
                className="studio-panel p-5"
              >
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-5 font-display text-[1.4rem] leading-none text-white">{item.step}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#bcc3cc]">{item.detail}</p>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ ...transition, delay: 0.12 }}
            className="studio-panel mt-8 grid gap-5 p-7 md:grid-cols-3 md:p-8"
          >
            {[
              ['Mode', 'Remote'],
              ['Duration', '1-6 Months'],
              ['Compensation', 'Paid'],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">{label}</p>
                <p className="mt-3 font-display text-[1.8rem] leading-none text-white">{value}</p>
              </div>
            ))}
          </motion.div>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#8c95a1]">
            Some projects may be covered by client confidentiality agreements — portfolio use of
            client work is subject to approval. Compensation, duration, and project scope are
            agreed before the internship begins.
          </p>
        </div>
      </section>

      <section className="relative py-14 md:py-18">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
          >
            <div className="studio-panel p-7 md:p-8">
              <PageEyebrow>What You Receive</PageEyebrow>
              <h2 className="font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
                Formal structure around the work.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#c2c8d0]">
                The internship is documented, reviewed, and closed out with verification-oriented outputs.
              </p>
              <ul className="mt-6 grid gap-3">
                {softBenefits.map((benefit) => (
                  <li key={benefit} className="text-sm leading-relaxed text-[#a9b0ba]">
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {outcomes.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{ ...transition, delay: Math.min(index * 0.05, 0.18) }}
                    className="studio-panel p-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                        <Icon className="h-4.5 w-4.5 text-white/75" />
                      </div>
                      <h3 className="font-display text-[1.6rem] leading-none text-white">{item.title}</h3>
                    </div>
                    <p className="mt-5 text-base leading-relaxed text-[#bcc3cc]">{item.copy}</p>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="apply" className="relative scroll-mt-24 pb-16 pt-8 md:pb-24">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={transition}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(115deg,rgba(255,122,56,0.16),rgba(7,11,16,0.96)_40%,rgba(44,183,204,0.12))] p-8 md:p-10 lg:p-14"
          >
            <PageEyebrow>Apply</PageEyebrow>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
              <div>
                <h2 className="max-w-4xl font-display text-4xl leading-[0.92] tracking-[-0.045em] text-white md:text-6xl">
                  Show us what
                  <br />
                  you can do.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d4d9df]">
                  Applications are read by the team building the work, not a recruiter queue. Bring
                  something you're good at — we'll give you something real to work on.
                </p>

                <div className="studio-hero-actions mt-8">
                  <Link href="/team" className="studio-button studio-button-secondary">
                    Meet the Team
                  </Link>
                  <Link href="/" className="studio-button studio-button-ghost">
                    Back to Studio
                  </Link>
                </div>
              </div>

              <InternshipApplicationForm />
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Intern;
