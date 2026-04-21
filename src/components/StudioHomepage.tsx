import { useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { Footer } from './Footer';

const MAIN_SITE_URL = 'https://theplotarmour.xyz';
const MERCH_SITE_URL = 'https://merch.theplotarmour.xyz';
const PROJECT_WHATSAPP_URL = 'https://wa.me/8744069597';

const navLinks = [
  { label: 'Selected Work', href: '#selected-work' },
  { label: 'Active Builds', href: '#active-builds' },
  { label: 'Creative Drops', href: '#creative-drops' },
  { label: 'Intern', href: '/intern' },
  { label: 'Team', href: '/team' },
];

const buildTypes = [
  {
    title: 'Brands',
    description: 'Identity systems, campaigns, and launch-ready assets built to ship cleanly.',
  },
  {
    title: 'Products',
    description: 'Web platforms, AI tools, and digital experiences taken from concept to release.',
  },
  {
    title: 'Games',
    description: 'Playable worlds, prototypes, and multiplayer concepts built with production intent.',
  },
  {
    title: 'Systems',
    description: 'Operational pipelines, internal tooling, and delivery infrastructure behind the work.',
  },
];

const selectedWork = [
  {
    title: 'Battalion',
    label: 'Strategic multiplayer',
    description: 'A tactical game system built for repeatable match depth, sharp interfaces, and live iteration.',
    status: 'Live',
    image: '/battalion.png',
    link: 'https://playbattalion.vercel.app/',
  },
  {
    title: 'The Last Procession',
    label: 'Multiplayer horror',
    description: 'A psychological horror build focused on co-op survival, tension loops, and cinematic pacing.',
    status: 'In Development',
    image: '/procession.png',
  },
  {
    title: 'CandorAI',
    label: 'AI social product',
    description: 'A social AI product exploring expressive interaction, creation flows, and scalable systems.',
    status: 'In Development',
    image: '/candor.png',
  },
  {
    title: 'CourtwiseAI',
    label: 'Legal learning AI',
    description: 'A legal learning platform designed around clarity, practice flow, and product-led guidance.',
    status: 'In Development',
    gradient: 'from-[#1d1627] via-[#11131a] to-[#090b11]',
    accent: 'CW',
  },
];

const creativeDrops = [
  {
    title: 'Identity Sprint',
    detail: 'Short-cycle brand experiments with naming, visual tone, and launch-ready direction.',
  },
  {
    title: 'Product Slices',
    detail: 'Fast interface and feature builds used to test product signal before full production.',
  },
  {
    title: 'Content Systems',
    detail: 'Visual drops and campaign outputs built in tight loops for speed and consistency.',
  },
];

const whyStudio = [
  'Full-stack execution',
  'System-driven builds',
  'Long-term IP focus',
  'Integrated teams',
];

const activeBuilds = [
  {
    title: 'Products',
    items: [
      { name: 'Battalion', state: 'Live', link: 'https://playbattalion.vercel.app/' },
      { name: 'CandorAI', state: 'In Development' },
      { name: 'CourtwiseAI', state: 'In Development' },
    ],
  },
  {
    title: 'Brands',
    items: [
      { name: 'PlotArmour Merch', state: 'Live', link: MERCH_SITE_URL },
      { name: 'PlotArmour Store', state: 'Live', link: MAIN_SITE_URL },
      { name: 'Cavalier', state: 'Live', link: 'https://theplotarmour.store/cavalier' },
    ],
  },
  {
    title: 'Systems',
    items: [
      { name: 'Suruchi', state: 'Live', link: 'https://suruchi.theplotarmour.store/' },
      { name: 'Aryn', state: 'Building' },
      { name: 'Elev8', state: 'Live', link: 'https://elev8media.vercel.app/' },
    ],
  },
];

const sectionTransition = { duration: 0.9, ease: [0.19, 1, 0.22, 1] as const };

const heroSignals = ['Selected Work', 'Active Builds', 'Rapid Drops'];

const peopleLinks = [
  {
    title: 'Team',
    copy: 'Meet the operators, designers, engineers, and builders behind the Studio.',
    href: '/team',
  },
  {
    title: 'Internships',
    copy: 'Step into active builds through structured internships tied to real output.',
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
              Built by PlotArmour
            </p>
            <h1 className="max-w-[920px] font-display text-[2.85rem] font-medium leading-[0.92] tracking-[-0.055em] text-white sm:text-[4rem] lg:text-[5.3rem] xl:text-[6rem]">
              Where brands,
              <br />
              products, and games
              <br />
              get built.
            </h1>
            <p className="mt-8 max-w-[640px] text-base leading-relaxed text-[#c2c8d0] md:text-xl">
              PlotArmour Studio is the execution layer. Selected work, active builds, and rapid drops across brand,
              product, and game systems.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a href="#execution-layer" data-cursor-pill className="studio-button studio-button-primary">
                Enter the Studio
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#selected-work" data-cursor-pill className="studio-button studio-button-secondary">
                View Work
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
                href="https://theplotarmour.store/"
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
              className="mt-12 flex flex-wrap gap-3"
            >
              {heroSignals.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/[0.1] bg-white/[0.035] px-5 py-2.5 text-[11px] uppercase tracking-[0.32em] text-[#d7dde4]"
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
              <SectionEyebrow>Execution Layer</SectionEyebrow>
              <h2 className="max-w-lg font-display text-4xl font-normal leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
                Real systems. Clear outputs.
              </h2>
            </div>

            <div className="grid gap-8">
              <p className="max-w-2xl text-lg leading-relaxed text-[#c4cad3]">
                PlotArmour Studio is where ideas are built into real systems across brand,
                product, and games. We work across design, technology, and production to ship
                complete outputs, not partial work.
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                {['Design', 'Develop', 'Ship'].map((item) => (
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
            <SectionEyebrow>What We Build</SectionEyebrow>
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

      <section id="selected-work" className="relative py-16 md:py-24">
        <div className="container-studio">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={sectionTransition}
            className="grid gap-6 pb-10 md:grid-cols-[minmax(0,1fr)_minmax(260px,0.8fr)] md:items-end"
          >
            <div>
              <SectionEyebrow>Selected Work</SectionEyebrow>
              <h2 className="max-w-3xl font-display text-4xl font-normal leading-[0.94] tracking-[-0.04em] text-white md:text-5xl lg:text-6xl">
                Work that proves the system.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-[#bfc6cf]">
              Products, platforms, and game builds shaped through the same execution layer.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-2">
            {selectedWork.map((item, index) => {
              const Component = item.link ? motion.a : motion.div;
              const linkProps = item.link
                ? { href: item.link, target: '_blank', rel: 'noopener noreferrer' }
                : {};

              return (
                <Component
                  key={item.title}
                  {...linkProps}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ ...sectionTransition, delay: index * 0.06 }}
                  className="group studio-panel relative flex min-h-[28rem] flex-col justify-between overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1 md:min-h-[32rem] md:p-8"
                >
                  <div className="absolute inset-0">
                    {item.image ? (
                      <>
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover opacity-40 transition-transform duration-500 group-hover:scale-[1.03] group-hover:opacity-60"
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,8,11,0.1),rgba(6,8,11,0.65)_45%,rgba(6,8,11,0.95))]" />
                      </>
                    ) : (
                      <div className={`h-full w-full bg-gradient-to-br ${item.gradient}`} />
                    )}
                  </div>

                  {!item.image ? (
                    <div className="pointer-events-none absolute bottom-5 right-6 font-display text-7xl font-normal text-white/[0.07] md:text-8xl">
                      {item.accent}
                    </div>
                  ) : null}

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
                      {item.link ? (
                        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-white/[0.72] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      ) : null}
                    </div>
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-[#d6dae0]">
                      {item.description}
                    </p>
                  </div>
                </Component>
              );
            })}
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
              <SectionEyebrow>Rapid Builds</SectionEyebrow>
              <h2 className="font-display text-4xl font-normal leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
                Creative Drops
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-[#b8bfc9] md:text-lg">
              Short-cycle experiments across brand, product, and content. Fast outputs. Clean signals.
            </p>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-3">
            {creativeDrops.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...sectionTransition, delay: index * 0.05 }}
                className="studio-panel p-6"
              >
                <p className="text-[11px] uppercase tracking-[0.34em] text-[#88909d]">2hr build</p>
                <h3 className="mt-6 font-display text-[1.8rem] font-normal leading-none text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#bcc3cc]">{item.detail}</p>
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

      <section id="active-builds" className="relative py-16 md:py-24">
        <div className="container-studio">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={sectionTransition}
            className="pb-8"
          >
            <SectionEyebrow>Active Builds</SectionEyebrow>
            <h2 className="max-w-3xl font-display text-4xl font-normal leading-[0.94] tracking-[-0.04em] text-white md:text-5xl lg:text-6xl">
              Current products, brands, and systems.
            </h2>
          </motion.div>

          <div className="grid gap-4 lg:grid-cols-3">
            {activeBuilds.map((group, index) => (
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
                    {group.items.length} builds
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
                  Start a project.
                  <br />
                  Let&apos;s build something real.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d4d9df]">
                  Bring the brief into the Studio, or step back through the PlotArmour main site
                  to see the wider system around it.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <a
                  href={PROJECT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-pill
                  className="studio-button studio-button-primary"
                >
                  Start a Project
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
                <a href="#selected-work" data-cursor-pill className="studio-button studio-button-ghost">
                  View Work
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
