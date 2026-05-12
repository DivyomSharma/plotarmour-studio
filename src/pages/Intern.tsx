import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, FileText, LineChart, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '@/components/Footer';
import { Seo } from '@/components/Seo';
import { DEFAULT_SITE_URL } from '@/lib/site';

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSflq3iojscv-9dgWYQe55a3ScQqsNfgEbTqT_TnRRKDON3N2A/viewform?usp=dialog';

const transition = { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const };

const roleTracks = [
  'AI Content Creation',
  'Web Development',
  'UI/UX & Graphic Design',
  'Digital Brand & Experience',
  'Research & Development',
  'Business Marketing Operations',
];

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
  { step: 'Apply', detail: 'Submit the form with your role interest and relevant work.' },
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

const Intern = () => {
  const internshipSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'PlotArmour Studio Internships',
    url: `${DEFAULT_SITE_URL}/intern`,
    description:
      'Apply for PlotArmour Studio internships across AI, web development, design, research, and digital brand work.',
    isPartOf: {
      '@type': 'WebSite',
      name: 'PlotArmour Studio',
      url: DEFAULT_SITE_URL,
    },
    mainEntity: {
      '@type': 'ItemList',
      name: 'Internship Tracks',
      itemListElement: roleTracks.map((role, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: role,
      })),
    },
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <Seo
        title="Intern at PlotArmour Studio | Apply for Active Build Roles"
        description="Apply for PlotArmour Studio internships across AI, design, development, research, and digital systems with real project contribution."
        path="/intern"
        image="/intern-banner.png"
        schema={internshipSchema}
      />
      <div className="studio-noise" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,120,64,0.1),transparent_30%),radial-gradient(circle_at_86%_12%,rgba(78,194,216,0.08),transparent_24%),linear-gradient(180deg,#06080c_0%,#05070a_100%)]" />

      <motion.div
        className="fixed left-6 top-6 z-50"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={transition}
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/[0.4] px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/80 backdrop-blur-xl transition-colors duration-200 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Studio
        </Link>
      </motion.div>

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

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="studio-button studio-button-primary">
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/team" className="studio-button studio-button-secondary">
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
            className="grid gap-4"
          >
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

      <section className="relative pb-16 pt-8 md:pb-24">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={transition}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(115deg,rgba(255,122,56,0.16),rgba(7,11,16,0.96)_40%,rgba(44,183,204,0.12))] p-8 md:p-10 lg:p-14"
          >
            <PageEyebrow>Apply</PageEyebrow>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <h2 className="max-w-4xl font-display text-4xl leading-[0.92] tracking-[-0.045em] text-white md:text-6xl">
                  Ready to work
                  <br />
                  inside the Studio?
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d4d9df]">
                  Apply through the form, review the team, and step into builds where the work is active and visible.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="studio-button studio-button-primary">
                  <ExternalLink className="h-4 w-4" />
                  Apply Now
                </a>
                <Link to="/team" className="studio-button studio-button-secondary">
                  Meet the Team
                </Link>
                <Link to="/" className="studio-button studio-button-ghost">
                  Back to Studio
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Intern;
