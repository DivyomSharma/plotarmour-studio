'use client';

import { motion } from 'framer-motion';
import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { AlertCircle, ArrowRight, Check, FileText, LineChart, ShieldCheck, Users } from 'lucide-react';
import Link from '@/components/RouterLink';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/site/SiteHeader';
import { roleTracks } from '@/lib/intern';
import { insertInternshipApplication } from '@/lib/supabase';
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
    title: 'Performance-led growth',
    copy: 'Strong work can open the door to deeper roles, retained collaboration, or long-term fit.',
  },
  {
    title: 'Remote by design',
    copy: 'The setup is built to work asynchronously while still keeping accountability high.',
  },
];

const journey = [
  { step: 'Apply', detail: 'Send the application with your track interest and relevant work.' },
  { step: 'Review', detail: 'We review fit, execution quality, and alignment with current builds.' },
  { step: 'Offer', detail: 'Selected candidates receive a structured internship offer and onboarding context.' },
  { step: 'Build', detail: 'You work on active assignments with feedback, timelines, and measurable output.' },
  { step: 'Evaluate', detail: 'The internship closes with a performance review and next-step decision.' },
];

const outcomes = [
  { icon: FileText, title: 'Offer Letter', copy: 'Formal onboarding documentation for selected applicants.' },
  { icon: ShieldCheck, title: 'Structured Agreement', copy: 'Clear terms, role expectations, and delivery context.' },
  { icon: LineChart, title: 'Performance Review', copy: 'Feedback based on execution quality, consistency, and output.' },
  { icon: Users, title: 'Completion Certificate', copy: 'Issued on successful completion with verification context.' },
];

function PageEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-4 text-[11px] uppercase tracking-[0.42em] text-[#8f96a3]">
      <span className="h-px w-10 bg-white/[0.18]" />
      <span>{children}</span>
    </div>
  );
}

type Field = 'name' | 'email' | 'track' | 'experience' | 'timeline' | 'consent';
type Errors = Partial<Record<Field, string>>;

/**
 * Native internship application. Writes straight to Supabase — the anon role
 * may insert and nothing else, so nothing here can read another applicant back.
 */
function InternshipApplicationForm() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    track: '',
    portfolio: '',
    experience: '',
    timeline: '',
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
    if (!values.track) e.track = 'Choose the track you want.';
    if (values.experience.trim().length < 20)
      e.experience = 'Tell us a little more about what you have built (at least 20 characters).';
    if (!values.timeline.trim()) e.timeline = 'Tell us when you can start and for how long.';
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
    const { error } = await insertInternshipApplication({
      name: values.name.trim(),
      email: values.email.trim(),
      track: values.track,
      portfolio: values.portfolio.trim() || undefined,
      experience: values.experience.trim(),
      timeline: values.timeline.trim(),
      consent: values.consent,
    });
    setLoading(false);

    if (error) {
      setSubmitError(
        `We couldn't submit that — please try again, or email your application to ${CAREERS_EMAIL}.`,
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
          label="Name"
          required
          value={values.name}
          onChange={(v) => set('name', v)}
          onBlur={() => validateField('name')}
          error={errors.name}
        />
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
        <SelectField
          id="f-track"
          label="Track"
          required
          value={values.track}
          onChange={(v) => set('track', v)}
          onBlur={() => validateField('track')}
          error={errors.track}
          options={roleTracks}
          placeholder="Choose a track"
        />
        <TextField
          id="f-portfolio"
          label="Portfolio, LinkedIn, or GitHub"
          hint="Optional"
          value={values.portfolio}
          onChange={(v) => set('portfolio', v)}
          placeholder="https://"
        />
        <TextAreaField
          id="f-experience"
          label="What have you built?"
          required
          rows={4}
          value={values.experience}
          onChange={(v) => set('experience', v)}
          onBlur={() => validateField('experience')}
          error={errors.experience}
          placeholder="A project, a repo, a design file, a campaign — shipped work counts for more than credentials here."
        />
        <TextField
          id="f-timeline"
          label="Availability"
          required
          value={values.timeline}
          onChange={(v) => set('timeline', v)}
          onBlur={() => validateField('timeline')}
          error={errors.timeline}
          placeholder="e.g. from March, 3 months, ~20 hrs/week"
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

      <section className="relative flex min-h-[100svh] items-center pt-28 md:pt-32">
        <div className="container-studio relative z-10 grid gap-14 pb-16 pt-8 lg:grid-cols-[minmax(0,1.05fr)_340px] lg:items-end">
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
              Work on real builds across AI, design, development, and digital systems. The Studio
              internship is structured around contribution, not observation.
            </p>

            <div className="studio-hero-actions mt-10">
              <a href="#apply" className="studio-button studio-button-primary">
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link href="/team" className="studio-button studio-button-secondary">
                Meet the Team
              </Link>
              <a href="mailto:career.theplotarmour@gmail.com" className="studio-button studio-button-ghost">
                Contact Careers
              </a>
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
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">Signal</p>
              <p className="mt-3 font-display text-4xl leading-none text-white">Real Work</p>
              <p className="mt-2 text-sm text-[#bcc3cc]">You ship toward active outcomes instead of shadowing abstract internal exercises.</p>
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
            className="grid gap-8 pb-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end"
          >
            <div>
              <PageEyebrow>Open Tracks</PageEyebrow>
              <h2 className="font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
                Where you can plug into the Studio.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-[#c2c8d0]">
              We bring interns into tracks that map directly to current output across product, brand,
              systems, and media.
            </p>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {roleTracks.map((role, index) => (
              <motion.article
                key={role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ ...transition, delay: Math.min(index * 0.05, 0.2) }}
                className="studio-panel p-6"
              >
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">
                  Track {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-5 font-display text-[1.9rem] leading-none text-white">{role}</h3>
                <p className="mt-4 text-base leading-relaxed text-[#bcc3cc]">
                  Applicants should show strong curiosity, dependable execution, and a portfolio or proof of work where relevant.
                </p>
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
            className="pb-8"
          >
            <PageEyebrow>Internship Flow</PageEyebrow>
            <h2 className="max-w-3xl font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
              A clear path from application to review.
            </h2>
          </motion.div>

          <div className="grid gap-4 lg:grid-cols-5">
            {journey.map((item, index) => (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ ...transition, delay: Math.min(index * 0.05, 0.2) }}
                className="studio-panel p-5"
              >
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-5 font-display text-[1.6rem] leading-none text-white">{item.step}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#bcc3cc]">{item.detail}</p>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ ...transition, delay: 0.12 }}
            className="studio-panel mt-8 grid gap-5 p-7 md:grid-cols-4 md:p-8"
          >
            {[
              ['Mode', 'Remote'],
              ['Duration', '1-6 Months'],
              ['Compensation', 'Unpaid'],
              ['Growth', 'Performance-Based'],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">{label}</p>
                <p className="mt-3 font-display text-[1.8rem] leading-none text-white">{value}</p>
              </div>
            ))}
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
                  Ready to work
                  <br />
                  inside the Studio?
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d4d9df]">
                  Applications are read by the team building the work, not a recruiter queue. Tell us
                  the track you want and what you have already built.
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
