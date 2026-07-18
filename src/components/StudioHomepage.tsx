import { useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { Footer } from './Footer';

const MAIN_SITE_URL = 'https://theplotarmour.xyz';
const MERCH_SITE_URL = 'https://merch.theplotarmour.xyz';
const STORE_SITE_URL = 'https://store.theplotarmour.xyz';
const PROJECT_WHATSAPP_URL = 'https://wa.me/8744069597';

const navLinks = [
  { label: 'Ventures', href: '#ventures' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Creative Drops', href: '#creative-drops' },
  { label: 'Intern', href: '/intern' },
  { label: 'Team', href: '/team' },
];

const buildTypes = [
  {
    title: 'Workforce',
    description: 'Infrastructure for hiring, deployment, payroll, compliance, and managed workforce operations.',
  },
  {
    title: 'Manufacturing',
    description: 'Production-first systems for factories, MSMEs, inventory, quality, dispatch, and operations.',
  },
  {
    title: 'Enterprise',
    description: 'Configurable operating systems for service businesses, field teams, client operations, and reporting.',
  },
  {
    title: 'Talent',
    description: 'Networks for students, communities, internships, fellowships, events, and career pathways.',
  },
];

const ventures = [
  {
    title: 'Keystone',
    label: 'Enterprise Workforce Infrastructure',
    description: 'Workforce infrastructure for organizations that need reliable people, compliant operations, and scalable execution across recruitment, payroll, compliance, deployment, vendor workforce, and long-term support.',
    status: 'Venture',
    gradient: 'from-[#18243a] via-[#11131a] to-[#07090d]',
    accent: 'KS',
    focus: ['Contract Staffing', 'Managed Workforce', 'Payroll & Compliance', 'EOR', 'Facility Management'],
  },
  {
    title: 'VEDA',
    label: 'Manufacturing Operations Platform',
    description: 'A production-first platform for manufacturers moving beyond spreadsheets, WhatsApp, paper registers, and disconnected workflows into one simple operating system.',
    status: 'Venture',
    gradient: 'from-[#243022] via-[#11161a] to-[#07090d]',
    accent: 'VD',
    focus: ['Production Planning', 'Quality Control', 'Inventory', 'Attendance', 'Dispatch'],
  },
  {
    title: 'Verity',
    label: 'Enterprise Operations Platform',
    description: 'An operating system for service-driven organizations, centralizing field operations, CRM, documentation, inspections, dashboards, automation, and reporting.',
    status: 'Venture',
    gradient: 'from-[#231e34] via-[#11131a] to-[#07090d]',
    accent: 'VR',
    focus: ['Client Operations', 'Field Operations', 'CRM', 'Workflow Builder', 'Dashboards'],
  },
  {
    title: 'Convoke',
    label: 'Talent & Community Infrastructure',
    description: 'Talent infrastructure connecting students, professionals, communities, startups, and organizations through opportunities, events, fellowships, internships, sponsorships, and living portfolios.',
    status: 'Venture',
    gradient: 'from-[#30251b] via-[#141414] to-[#07090d]',
    accent: 'CV',
    focus: ['Events', 'Communities', 'Fellowships', 'Internships', 'Talent Discovery'],
  },
];

const creativeDrops = [
  {
    title: 'Battalion',
    label: 'Live game drop',
    detail: 'A tactical multiplayer game system built for repeatable match depth, sharp interfaces, and live iteration.',
    link: 'https://playbattalion.vercel.app/',
  },
  {
    title: 'Identity Sprint',
    label: 'Brand sprint',
    detail: 'Short-cycle brand experiments with naming, visual tone, and launch-ready direction.',
  },
  {
    title: 'Product Slices',
    label: 'Product sprint',
    detail: 'Fast interface and system slices used to test product signal before full production.',
  },
  {
    title: 'Content Systems',
    label: 'Content sprint',
    detail: 'Visual drops and campaign outputs built in tight loops for speed and consistency.',
  },
];

const whyStudio = [
  'Company-building focus',
  'Operational depth',
  'Long-term infrastructure',
  'Integrated execution',
];

const ecosystemGroups = [
  {
    title: 'Infrastructure',
    items: [
      { name: 'Keystone', state: 'Enterprise Workforce' },
      { name: 'Convoke', state: 'Talent & Community' },
    ],
  },
  {
    title: 'Operations',
    items: [
      { name: 'VEDA', state: 'Manufacturing Operations' },
      { name: 'Verity', state: 'Enterprise Operations' },
    ],
  },
  {
    title: 'Commerce & Brands',
    items: [
      { name: 'PlotArmour Merch', state: 'Live', link: MERCH_SITE_URL },
      { name: 'PlotArmour Store', state: 'Live', link: STORE_SITE_URL },
      { name: 'Cavalier', state: 'Live', link: `${STORE_SITE_URL}/cavalier` },
    ],
  },
];

const sectionTransition = { duration: 0.9, ease: [0.19, 1, 0.22, 1] as const };

const heroSignals = ['Company Building', 'Operational Systems', 'Venture Studio'];

const peopleLinks = [
  {
    title: 'Team',
    copy: 'Meet the operators, designers, engineers, and builders behind the Studio.',
    href: '/team',
  },
  {
    title: 'Internships',
    copy: 'Step into active ventures through structured internships tied to real output.',
    href: '/intern',
  },
];

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-4 text-[11px] uppercase tracking-[0.42em] text-[#8f96a3]">
      <span className="h-px w-10 bg-white/[0.18]" />
      <span>{children}</span>
    </div>
  );
}

function StatusPill({ value }: { value: string }) {
  const tone =
    value === 'Live'
      ? 'border-[#5dd6c0]/25 bg-[#5dd6c0]/10 text-[#9fe8dc]'
      : 'border-[#ff9a57]/25 bg-[#ff9a57]/10 text-[#ffbf91]';

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.28em] ${tone}`}
    >
      {value}
    </span>
  );
}

export function StudioHomepage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroShift = useSpring(useTransform(scrollYProgress, [0, 1], [0, 90]), {
    stiffness: 70,
    damping: 22,
    mass: 0.6,
  });
  const heroFade = useTransform(scrollYProgress, [0, 0.75], [1, 0.82]);
  const heroGlow = useTransform(scrollYProgress, [0, 1], [1, 1.14]);

  return (
    <div className="relative overflow-hidden">
      <div className="studio-noise" />
      <motion.div
        style={{ scale: heroGlow }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,120,64,0.16),transparent_32%),radial-gradient(circle_at_78%_12%,rgba(78,194,216,0.14),transparent_28%),linear-gradient(180deg,#06080c_0%,#05070a_100%)]"
      />

      <header className="fixed inset-x-0 top-0 z-50">
        <div className="container-studio pt-5">
          <div className="flex items-center justify-between rounded-full border border-white/[0.08] bg-black/[0.46] px-3 py-3 backdrop-blur-xl md:px-4">
            <a
              href="/"
              data-cursor-pill
              className="inline-flex items-center rounded-full border border-white/[0.08] bg-[linear-gradient(135deg,rgba(255,136,72,0.18),rgba(255,255,255,0.06)_58%,rgba(45,183,204,0.12))] px-5 py-2.5 text-sm font-medium uppercase tracking-[0.28em] text-white transition-colors duration-500 hover:border-white/[0.14]"
            >
              PlotArmour Studio
            </a>

            <nav className="hidden items-center gap-2 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-cursor-pill
                  className="rounded-full px-5 py-2.5 text-sm font-medium text-[#b5bcc7] transition-all duration-500 hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={MAIN_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-pill
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] px-5 py-2.5 text-sm font-medium text-white transition-all duration-500 hover:border-white/[0.18] hover:bg-white/[0.06]"
              >
                PlotArmour
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>

            <button
              type="button"
              aria-label="Toggle navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <AnimatePresence>
            {mobileMenuOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={sectionTransition}
                className="mt-3 rounded-[1.5rem] border border-white/10 bg-[#080b10]/95 p-4 backdrop-blur-xl md:hidden"
              >
                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-2xl px-4 py-3 text-sm text-[#c2c8d0] transition-colors duration-200 hover:bg-white/5 hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href={MAIN_SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 text-sm text-white"
                  >
                    Visit PlotArmour
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={MERCH_SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 text-sm text-white"
                  >
                    PlotArmour Merch
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <section ref={heroRef} className="relative flex min-h-[100svh] items-center pt-28 md:pt-32">
        <div className="container-studio relative z-10 pb-20 pt-10">
          <motion.div
            style={{ y: heroShift, opacity: heroFade }}
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sectionTransition, delay: 0.08 }}
            className="max-w-[980px]"
          >
            <p className="mb-6 text-[11px] uppercase tracking-[0.45em] text-[#97a0ad]">
              PlotArmour Ecosystem
            </p>
            <h1 className="max-w-[920px] font-display text-[2.85rem] font-medium leading-[0.92] tracking-[-0.055em] text-white sm:text-[4rem] lg:text-[5.3rem] xl:text-[6rem]">
              Building companies.
              <br />
              Not just
              <br />
              software.
            </h1>
            <p className="mt-8 max-w-[640px] text-base leading-relaxed text-[#c2c8d0] md:text-xl">
              PlotArmour Studio builds ventures inside the PlotArmour ecosystem. Every product starts by
              solving a real operational problem, then grows into internal systems, client products, or
              independent companies.
            </p>

            <div className="studio-hero-actions mt-10">
              <a href="#execution-layer" data-cursor-pill className="studio-button studio-button-primary">
                Enter the Studio
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#ventures" data-cursor-pill className="studio-button studio-button-secondary">
                View Ventures
              </a>
              <a
                href={MAIN_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-pill
                className="studio-button studio-button-ghost"
              >
                PlotArmour Main Site
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={MERCH_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-pill
                className="studio-button studio-button-secondary"
              >
                PlotArmour Merch
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={STORE_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-pill
                className="studio-button studio-button-ghost"
              >
                Visit Store
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...sectionTransition, delay: 0.22 }}
              className="studio-signal-row mt-12"
            >
              {heroSignals.map((item) => (
                <span
                  key={item}
                  className="studio-signal-pill"
                >
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </section>

      <section id="execution-layer" className="relative pb-8 pt-6 md:pb-10">
        <div className="container-studio">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={sectionTransition}
            className="studio-panel grid gap-10 p-8 md:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14"
          >
            <div>
              <SectionEyebrow>Venture Layer</SectionEyebrow>
              <h2 className="max-w-lg font-display text-4xl font-normal leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
                Operational problems become companies.
              </h2>
            </div>

            <div className="grid gap-8">
              <p className="max-w-2xl text-lg leading-relaxed text-[#c4cad3]">
                We work closely with businesses, communities, manufacturers, and enterprises to
                design software that removes friction from how people work. The best systems become
                durable ventures with focused teams and long-term operating intent.
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                {['Solve', 'Systemize', 'Scale'].map((item) => (
                  <div
                    key={item}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm uppercase tracking-[0.28em] text-white"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-16 md:py-20">
        <div className="container-studio">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={sectionTransition}
          >
            <SectionEyebrow>Infrastructure Layers</SectionEyebrow>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {buildTypes.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...sectionTransition, delay: index * 0.05 }}
                className="studio-panel p-6"
              >
                <h3 className="font-display text-[1.85rem] font-normal leading-none text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#b7bec8]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="ventures" className="relative py-16 md:py-24">
        <div className="container-studio">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={sectionTransition}
            className="grid gap-6 pb-10 md:grid-cols-[minmax(0,1fr)_minmax(260px,0.8fr)] md:items-end"
          >
            <div>
              <SectionEyebrow>Ventures</SectionEyebrow>
              <h2 className="max-w-3xl font-display text-4xl font-normal leading-[0.94] tracking-[-0.04em] text-white md:text-5xl lg:text-6xl">
                Companies inside the PlotArmour ecosystem.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-[#bfc6cf]">
              Workforce infrastructure, manufacturing operations, enterprise software, and talent ecosystems,
              all built from practical operational problems.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-2">
            {ventures.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ ...sectionTransition, delay: index * 0.06 }}
                  className="group studio-panel relative flex min-h-[28rem] flex-col justify-between overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1 md:min-h-[32rem] md:p-8"
                >
                  <div className="absolute inset-0">
                    <div className={`h-full w-full bg-gradient-to-br ${item.gradient}`} />
                  </div>

                  <div className="pointer-events-none absolute bottom-5 right-6 font-display text-7xl font-normal text-white/[0.07] md:text-8xl">
                    {item.accent}
                  </div>

                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.34em] text-[#a8afba]">
                        {item.label}
                      </p>
                    </div>
                    <StatusPill value={item.status} />
                  </div>

                  <div className="relative z-10 max-w-xl">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[2.1rem] font-normal leading-[0.92] tracking-[-0.04em] text-white md:text-[2.6rem]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-[#d6dae0]">
                      {item.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.focus.map((focus) => (
                        <span
                          key={focus}
                          className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#b8c0ca]"
                        >
                          {focus}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="creative-drops" className="relative py-16 md:py-20">
        <div className="container-studio">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={sectionTransition}
            className="flex flex-col gap-5 pb-8 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <SectionEyebrow>Rapid Systems</SectionEyebrow>
              <h2 className="font-display text-4xl font-normal leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
                Creative Drops
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-[#b8bfc9] md:text-lg">
              Short-cycle experiments across product, operations, and content. Fast outputs. Clean signals.
            </p>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {creativeDrops.map((item, index) => {
              const Component = item.link ? motion.a : motion.div;

              return (
              <Component
                key={item.title}
                {...(item.link
                  ? {
                    href: item.link,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  }
                  : {})}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...sectionTransition, delay: index * 0.05 }}
                className="studio-panel group p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[11px] uppercase tracking-[0.34em] text-[#88909d]">{item.label}</p>
                  {item.link ? (
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/55 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  ) : null}
                </div>
                <h3 className="mt-6 font-display text-[1.8rem] font-normal leading-none text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-[#bcc3cc]">{item.detail}</p>
              </Component>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative py-16 md:py-20">
        <div className="container-studio">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={sectionTransition}
            className="studio-panel grid gap-8 p-8 md:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
          >
            <div>
              <SectionEyebrow>Why Studio</SectionEyebrow>
              <h2 className="font-display text-4xl font-normal leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
                Built for execution.
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {whyStudio.map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-black/[0.18] px-5 py-5">
                  <p className="text-[11px] uppercase tracking-[0.34em] text-[#88909d]">Why Studio</p>
                  <p className="mt-3 font-display text-2xl font-normal leading-tight text-white">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="ecosystem" className="relative py-16 md:py-24">
        <div className="container-studio">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={sectionTransition}
            className="pb-8"
          >
            <SectionEyebrow>Ecosystem Map</SectionEyebrow>
            <h2 className="max-w-3xl font-display text-4xl font-normal leading-[0.94] tracking-[-0.04em] text-white md:text-5xl lg:text-6xl">
              Different layers of organizational infrastructure.
            </h2>
          </motion.div>

          <div className="grid gap-4 lg:grid-cols-3">
            {ecosystemGroups.map((group, index) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...sectionTransition, delay: index * 0.05 }}
                className="studio-panel p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[2rem] font-normal leading-none text-white">
                    {group.title}
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.34em] text-[#88909d]">
                    {group.items.length} ventures
                  </span>
                </div>

                <div className="mt-8 space-y-4">
                  {group.items.map((item) => {
                    const ItemComponent = item.link ? 'a' : 'div';

                    return (
                      <ItemComponent
                        key={item.name}
                        {...(item.link
                          ? {
                            href: item.link,
                            target: '_blank',
                            rel: 'noopener noreferrer',
                          }
                          : {})}
                        className="flex items-center justify-between gap-4 rounded-3xl border border-white/[0.08] bg-white/[0.025] px-4 py-4 transition-colors duration-200 hover:border-white/[0.16] hover:bg-white/[0.04]"
                      >
                        <div>
                          <p className="text-lg text-white">{item.name}</p>
                          <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-[#88909d]">
                            {item.state}
                          </p>
                        </div>
                        {item.link ? <ArrowUpRight className="h-4 w-4 shrink-0 text-white/70" /> : null}
                      </ItemComponent>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 md:py-20">
        <div className="container-studio">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={sectionTransition}
            className="grid gap-8 pb-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-end"
          >
            <div>
              <SectionEyebrow>People & Careers</SectionEyebrow>
              <h2 className="max-w-3xl font-display text-4xl font-normal leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
                Reach the team, or join the build.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-[#bfc6cf]">
              The Studio is not just work on display. You can move directly into the team page or the internship flow from here.
            </p>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2">
            {peopleLinks.map((item, index) => (
              <motion.a
                key={item.title}
                href={item.href}
                data-cursor-pill
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...sectionTransition, delay: index * 0.05 }}
                className="studio-panel group p-6 md:p-7"
              >
                <p className="text-[11px] uppercase tracking-[0.34em] text-[#88909d]">Studio Access</p>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-[2rem] font-normal leading-none text-white">{item.title}</h3>
                    <p className="mt-4 max-w-lg text-base leading-relaxed text-[#bcc3cc]">{item.copy}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-white/[0.72] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className="relative pb-16 pt-8 md:pb-24">
        <div className="container-studio">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={sectionTransition}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(115deg,rgba(255,122,56,0.18),rgba(7,11,16,0.96)_40%,rgba(44,183,204,0.14))] p-8 md:p-10 lg:p-14"
          >
            <SectionEyebrow>Next Move</SectionEyebrow>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <h2 className="max-w-4xl font-display text-4xl font-normal leading-[0.92] tracking-[-0.045em] text-white md:text-6xl">
                  Build with the Studio.
                  <br />
                  Turn operations into infrastructure.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d4d9df]">
                  Bring the operational problem into the Studio, or step back through the PlotArmour
                  main site to see the wider ecosystem around it.
                </p>
              </div>

              <div className="studio-hero-actions lg:flex-col lg:items-stretch">
                <a
                  href={PROJECT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-pill
                  className="studio-button studio-button-primary"
                >
                  Start a Venture Brief
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={MAIN_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-pill
                  className="studio-button studio-button-secondary"
                >
                  Visit PlotArmour
                </a>
                <a href="#ventures" data-cursor-pill className="studio-button studio-button-ghost">
                  View Ventures
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
