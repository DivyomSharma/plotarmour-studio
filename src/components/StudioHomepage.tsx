import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X, Play, Shield, Cpu, Code2, Database, BookOpen, Layers } from 'lucide-react';
import { Footer } from './Footer';

const MAIN_SITE_URL = 'https://theplotarmour.xyz';

const navLinks = [
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Blueprints', href: '#blueprints' },
  { label: 'Experiments', href: '#experiments' },
  { label: 'Team', href: '/team' },
  { label: 'Interns', href: '/intern' },
];

const pipelineStages = [
  { step: '01', title: 'Idea & Mapping', desc: 'Identify core operational bottlenecks in major industries. Document manual flows.' },
  { step: '02', title: 'Deep Research', desc: 'Synthesise industry blueprints, compliance maps, and competitive dynamics.' },
  { step: '03', title: 'Validation', desc: 'Prototype mock structures. Obtain validation from industry operators.' },
  { step: '04', title: 'Product & Brand', desc: 'Design systems-level UX and construct a highly focused brand identity.' },
  { step: '05', title: 'Engineering', desc: 'Ship production-ready software using our internal reusable platforms.' },
  { step: '06', title: 'Operational Launch', desc: 'Deploy with initial client groups and refine based on real usage metrics.' },
  { step: '07', title: 'Scale & Spinout', desc: 'Establish independent leadership, roadmap, and transition to a standalone entity.' },
];

const capabilities = [
  { icon: BookOpen, title: 'Research & Strategy', desc: 'Mapping market friction, identifying legacy bottlenecks, and validating opportunities.' },
  { icon: Layers, title: 'Brand Systems', desc: 'Identity, storytelling, positioning, and visual guidelines engineered to survive market noise.' },
  { icon: Cpu, title: 'Applied AI & Automation', desc: 'Integrating production-grade agent frameworks and automating manual operations.' },
  { icon: Code2, title: 'Systems Engineering', desc: 'Building high-performance APIs, reliable data structures, and highly responsive interfaces.' },
];

const ventures = [
  {
    name: 'Keystone',
    category: 'Workforce Infrastructure',
    accentColor: '#1d4ed8',
    status: 'Active',
    description: 'Enterprise workforce infrastructure platform helping organizations manage staffing, payroll, and compliance at scale.',
    roadmap: 'Phase 2 Scaleout',
  },
  {
    name: 'Verity',
    category: 'Operations Software',
    accentColor: '#059669',
    status: 'Active',
    description: 'The operational operating system for service businesses, linking orders, workforce, and proof of work in real-time.',
    roadmap: 'Beta Trial',
  },
  {
    name: 'VEDA',
    category: 'Manufacturing Software',
    accentColor: '#c2410c',
    status: 'Active',
    description: 'Purpose-built factory operating system connecting production, inventory, dispatch, and shop-floor intelligence.',
    roadmap: 'Alpha Testing',
  },
  {
    name: 'Convoke',
    category: 'Talent Infrastructure',
    accentColor: '#ea580c',
    status: 'Active',
    description: 'Community and talent infrastructure helping students and professionals discover opportunities and collaborate.',
    roadmap: 'Platform Build',
  },
  {
    name: 'PlotArmour Store',
    category: 'Lifestyle Brand',
    accentColor: '#525252',
    status: 'Planned',
    description: 'The creative outlet for the group, drops, and community products reflecting our design culture.',
    roadmap: 'Design Phase',
  },
];

const internalPlatforms = [
  { name: 'Core Design System', status: 'v2.4.0', type: 'Design & Code' },
  { name: 'AI Agent Orchestrator', status: 'Beta v0.8', type: 'Framework' },
  { name: 'Infrastructure Template Stack', status: 'Stable', type: 'DevOps' },
  { name: 'Blueprint Library', status: 'Internal', type: 'Research' },
];

const blueprints = [
  { code: 'BP-WRK', title: 'Workforce Blueprint', type: 'Keystone', sectors: 'Staffing, Compliance, Gig-Economy' },
  { code: 'BP-MFG', title: 'Manufacturing Blueprint', type: 'VEDA', sectors: 'Assembly Lines, Inventory, Dispatch' },
  { code: 'BP-OPS', title: 'Operations Blueprint', type: 'Verity', sectors: 'Consulting, Real Estate, Logistics' },
  { code: 'BP-TLN', title: 'Community Blueprint', type: 'Convoke', sectors: 'Networking, Talent Discovery, Events' },
];

const experiments = [
  { title: 'Project Sentinel', type: 'Robotics Integration', desc: 'Real-time telemetry feeds translated to factory management dashboards.' },
  { title: 'Vera AI', type: 'Agent Framework', desc: 'Automating multi-party contract validation and regulatory compliance matching.' },
  { title: 'PlotPack', type: 'Asset Pack', desc: 'Next-gen design patterns and shader blueprints for spatial experiences.' },
];

export function StudioHomepage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePipelineStep, setActivePipelineStep] = useState(0);

  return (
    <div className="min-h-screen bg-black text-[#f5f5f7] selection:bg-white/20 selection:text-white">
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="container-studio pt-5">
          <div className="flex items-center justify-between rounded-full border border-white/[0.08] bg-black/60 px-3 py-3 backdrop-blur-xl md:px-4">
            <a
              href="/"
              className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-5 py-2.5 text-sm font-semibold tracking-tight text-white transition-colors duration-300 hover:border-white/[0.14]"
            >
              PlotArmour Studio
            </a>

            <nav className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-[#86868b] transition-all duration-300 hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={MAIN_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:border-white/[0.2] hover:bg-white/[0.06]"
              >
                Ecosystem
                <ArrowUpRight className="h-3.5 w-3.5" />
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
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="absolute inset-x-4 top-24 rounded-2xl border border-white/[0.08] bg-black/95 p-4 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm text-[#86868b] transition-colors duration-200 hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={MAIN_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-xl px-4 py-3 text-sm text-white"
                >
                  Ecosystem ↗
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative flex min-h-screen flex-col justify-end pb-20 pt-32">
        <div className="container-studio">
          <div className="max-w-5xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7c3aed]/20 bg-[#7c3aed]/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#a78bfa]">
              Venture Lab & Innovation Engine
            </div>
            <h1 className="text-balance text-[clamp(2.8rem,7.5vw,6rem)] font-semibold leading-[1.0] tracking-tight text-white">
              We build companies before they become companies.
            </h1>
            <p className="mt-8 max-w-2xl text-[1.2rem] leading-relaxed text-[#86868b]">
              PlotArmour Studio is the R&D headquarters of PlotArmour Group. We research, design, engineer, and validate the infrastructure platforms powering our ecosystem.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#pipeline" className="btn-primary">
                Explore Pipeline
              </a>
              <a href="#ventures" className="btn-secondary">
                Active Ventures
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Dashboard ─────────────────────────────────────────────── */}
      <section className="border-y border-white/[0.08] bg-neutral-950/40 py-12">
        <div className="container-studio">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-l border-white/[0.08] pl-6">
              <p className="text-xs uppercase tracking-wider text-[#86868b]">Active Ventures</p>
              <p className="mt-2 text-4xl font-bold text-white">04</p>
            </div>
            <div className="border-l border-white/[0.08] pl-6">
              <p className="text-xs uppercase tracking-wider text-[#86868b]">R&D Experiments</p>
              <p className="mt-2 text-4xl font-bold text-white">12</p>
            </div>
            <div className="border-l border-white/[0.08] pl-6">
              <p className="text-xs uppercase tracking-wider text-[#86868b]">Internal Platforms</p>
              <p className="mt-2 text-4xl font-bold text-white">09</p>
            </div>
            <div className="border-l border-white/[0.08] pl-6">
              <p className="text-xs uppercase tracking-wider text-[#86868b]">Current Blueprint Libraries</p>
              <p className="mt-2 text-4xl font-bold text-white">04</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Venture Pipeline ──────────────────────────────────────── */}
      <section id="pipeline" className="section border-b border-white/[0.08]">
        <div className="container-studio">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#86868b]">The Engine</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Venture Building Pipeline
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.5fr_2.5fr] lg:items-start">
            <div className="flex flex-col gap-2">
              {pipelineStages.map((stage, idx) => (
                <button
                  key={stage.step}
                  onClick={() => setActivePipelineStep(idx)}
                  className={`flex items-start gap-4 rounded-xl border p-4 text-left transition-all duration-300 ${
                    activePipelineStep === idx
                      ? 'border-white/10 bg-white/[0.04]'
                      : 'border-transparent opacity-50 hover:opacity-80'
                  }`}
                >
                  <span className="text-xs font-semibold tracking-wider text-[#86868b]">{stage.step}</span>
                  <div>
                    <h3 className="font-semibold text-white">{stage.title}</h3>
                  </div>
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-neutral-950 p-8 lg:p-10 min-h-[280px] flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#86868b]">Stage Details</p>
                <h4 className="mt-4 text-2xl font-semibold text-white">
                  {pipelineStages[activePipelineStep].title}
                </h4>
                <p className="mt-4 leading-relaxed text-[#86868b]">
                  {pipelineStages[activePipelineStep].desc}
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-6">
                <span className="text-xs text-[var(--fg-subtle)]">Active Validation Phase</span>
                <span className="text-xs text-white">PlotArmour Standard V2</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Capabilities ──────────────────────────────────────────── */}
      <section id="capabilities" className="section border-b border-white/[0.08]">
        <div className="container-studio">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#86868b]">Core R&D</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Studio Capabilities
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 hover:border-white/[0.14]"
                >
                  <Icon className="h-6 w-6 text-white/80" />
                  <h3 className="mt-6 font-semibold text-white">{c.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#86868b]">{c.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Active Ventures ───────────────────────────────────────── */}
      <section id="ventures" className="section border-b border-white/[0.08]">
        <div className="container-studio">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#86868b]">Incubating</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Active Portfolio Ventures
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ventures.map((v) => (
              <div
                key={v.name}
                className="group relative flex flex-col justify-between rounded-xl border border-white/[0.08] bg-neutral-950 p-6 hover:border-white/[0.14]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">{v.name}</h3>
                    <span className="rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[10px] text-[#86868b]">
                      {v.roadmap}
                    </span>
                  </div>
                  <p className="mt-1 text-xs uppercase tracking-wider text-[var(--fg-subtle)]">
                    {v.category}
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-[#86868b]">{v.description}</p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#86868b]">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: v.accentColor }} />
                    {v.status}
                  </span>
                  <a
                    href={MAIN_SITE_URL}
                    className="text-xs text-[var(--fg-subtle)] hover:text-white"
                  >
                    View Group
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Internal Platforms ────────────────────────────────────── */}
      <section className="section border-b border-white/[0.08]">
        <div className="container-studio">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#86868b]">Reusable Base</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                Internal Platforms & Tooling
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-[#86868b]">
                We construct systems on top of clean, shared blueprints and platforms, allowing each new product iteration to spin up with immediate capability.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {internalPlatforms.map((p) => (
                <div key={p.name} className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.01] px-5 py-4">
                  <div>
                    <h3 className="text-xs font-semibold text-white">{p.name}</h3>
                    <p className="text-[10px] text-[#86868b]">{p.type}</p>
                  </div>
                  <span className="rounded-full bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-mono text-white/60">
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Blueprint Explorer ────────────────────────────────────── */}
      <section id="blueprints" className="section border-b border-white/[0.08]">
        <div className="container-studio">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#86868b]">Architecture</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Blueprint Explorer
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {blueprints.map((bp) => (
              <div
                key={bp.code}
                className="rounded-xl border border-white/[0.08] bg-neutral-950 p-6 hover:border-white/[0.14]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#86868b]">{bp.code}</span>
                  <span className="rounded bg-white/[0.04] px-2 py-0.5 text-[9px] uppercase tracking-wider text-white/50">
                    {bp.type}
                  </span>
                </div>
                <h3 className="mt-6 text-sm font-semibold text-white">{bp.title}</h3>
                <p className="mt-2 text-[10px] leading-relaxed text-[#86868b]">Sectors: {bp.sectors}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experimental Lab ──────────────────────────────────────── */}
      <section id="experiments" className="section border-b border-white/[0.08]">
        <div className="container-studio">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#86868b]">Experimental Lab</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Active Experiments
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {experiments.map((exp) => (
              <div
                key={exp.title}
                className="rounded-xl border border-white/[0.08] bg-neutral-950 p-6 hover:border-white/[0.14]"
              >
                <span className="text-[10px] uppercase tracking-wider text-[#86868b]">
                  {exp.type}
                </span>
                <h3 className="mt-3 font-semibold text-white">{exp.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#86868b]">{exp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <Footer />
    </div>
  );
}
