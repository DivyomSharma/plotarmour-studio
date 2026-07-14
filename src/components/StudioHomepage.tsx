import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Menu, X, Cpu, Code2, Layers, BookOpen, ChevronRight } from 'lucide-react';
import { Footer } from './Footer';

const MAIN_SITE_URL = 'https://theplotarmour.xyz';

const navLinks = [
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Blueprints', href: '#blueprints' },
  { label: 'Experiments', href: '#experiments' },
  { label: 'Research', href: '/research' },
  { label: 'Blueprints Spec', href: '/blueprints' },
  { label: 'Team', href: '/team' },
  { label: 'Interns', href: '/intern' },
];

const pipelineStages = [
  { step: '01', title: 'Idea & Mapping', desc: 'Identify core operational bottlenecks in legacy industries. Map physical workflow data.' },
  { step: '02', title: 'Deep Research', desc: 'Synthesise regulatory boundaries, compliance matrices, and competitive gaps.' },
  { step: '03', title: 'Validation', desc: 'Construct mock layout schemas and obtain validation from industry operators.' },
  { step: '04', title: 'Product & Brand', desc: 'Design systems-level UX and construct high-control brand identities.' },
  { step: '05', title: 'Systems Engineering', desc: 'Ship production-ready code blocks and deploy on edge networks.' },
  { step: '06', title: 'Operational Launch', desc: 'Deploy with initial client groups and iterate based on live telemetry.' },
  { step: '07', title: 'Scale & Spinout', desc: 'Transition management to independent leadership and establish capitalization models.' },
];

const capabilities = [
  { icon: BookOpen, title: 'Research & Strategy', desc: 'Mapping market friction, identifying legacy bottlenecks, and validating opportunities.' },
  { icon: Layers, title: 'Brand Systems', desc: 'Identity, storytelling, positioning, and visual guidelines engineered to survive market noise.' },
  { icon: Cpu, title: 'Applied AI & Automation', desc: 'Integrating production-grade agent frameworks and automating manual operations.' },
  { icon: Code2, title: 'Systems Engineering', desc: 'Building high-performance APIs, reliable data structures, and highly responsive interfaces.' },
];

const ventures = [
  {
    slug: 'keystone',
    name: 'Keystone',
    category: 'Workforce Infrastructure',
    accentColor: '#1d4ed8',
    status: 'Active',
    description: 'Enterprise workforce infrastructure platform helping organizations manage staffing, payroll, and compliance at scale.',
    roadmap: 'Phase 2 Scaleout',
  },
  {
    slug: 'verity',
    name: 'Verity',
    category: 'Operations Software',
    accentColor: '#059669',
    status: 'Active',
    description: 'The operational operating system for service businesses, linking orders, workforce, and proof of work in real-time.',
    roadmap: 'Beta Trial',
  },
  {
    slug: 'veda',
    name: 'VEDA',
    category: 'Manufacturing Software',
    accentColor: '#c2410c',
    status: 'Active',
    description: 'Purpose-built factory operating system connecting production, inventory, dispatch, and shop-floor intelligence.',
    roadmap: 'Alpha Testing',
  },
  {
    slug: 'convoke',
    name: 'Convoke',
    category: 'Talent Infrastructure',
    accentColor: '#ea580c',
    status: 'Active',
    description: 'Community and talent infrastructure helping students and professionals discover opportunities and collaborate.',
    roadmap: 'Platform Build',
  },
];

const blueprints = [
  { code: 'BP-WRK', title: 'Workforce Blueprint', type: 'Keystone', sectors: 'Staffing, Compliance, Gig-Economy' },
  { code: 'BP-MFG', title: 'Manufacturing Blueprint', type: 'VEDA', sectors: 'Assembly Lines, Inventory, Dispatch' },
  { code: 'BP-OPS', title: 'Operations Blueprint', type: 'Verity', sectors: 'Consulting, Real Estate, Logistics' },
  { code: 'BP-TLN', title: 'Community Blueprint', type: 'Convoke', sectors: 'Networking, Talent Discovery, Events' },
];

const internalPlatforms = [
  { name: 'Core Design System', status: 'v2.4.0', type: 'Design & Code' },
  { name: 'AI Agent Orchestrator', status: 'Beta v0.8', type: 'Framework' },
  { name: 'Infrastructure Template Stack', status: 'Stable', type: 'DevOps' },
  { name: 'Blueprint Library', status: 'Internal', type: 'Research' },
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
    <div className="min-h-screen bg-black text-[#f5f5f7] selection:bg-white/20 selection:text-white transition-colors">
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
                  className="rounded-full px-4 py-2 text-xs uppercase tracking-wider font-semibold text-[#86868b] transition-all duration-300 hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={MAIN_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] px-4 py-2 text-xs uppercase tracking-wider font-semibold text-white transition-all duration-300 hover:border-white/[0.2] hover:bg-white/[0.06]"
              >
                Ecosystem
                <ArrowUpRight className="h-3 w-3" />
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
      </header>

      {/* ── Hero Section (120-160px spacing, full viewport presence) ── */}
      <section className="relative flex min-h-screen flex-col justify-center pb-20 pt-40">
        <div className="container-studio space-y-12">
          <div className="max-w-5xl space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">
              VENTURE BUILDING CORE · GROUP R&D
            </span>
            <h1 className="text-balance font-serif text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[1.05] tracking-tight text-white">
              We build companies before they become companies.
            </h1>
            <p className="mt-8 max-w-2xl font-serif text-xl md:text-2xl italic leading-relaxed text-[#86868b]">
              The internal innovation lab and venture building core of PlotArmour Group. We research, design, and prototype industrial software applications.
            </p>
          </div>

          {/* Large Architectural Hero Image */}
          <div className="w-full overflow-hidden rounded-2xl border border-white/[0.08] aspect-[21/9] bg-neutral-900">
            <img
              src="/hero_editorial.png"
              alt="PlotArmour Studio Headquarters"
              className="w-full h-full object-cover grayscale brightness-90"
            />
          </div>
        </div>
      </section>

      {/* Spacing Scale: 140-200px between major sections */}
      <div className="container-studio my-36">
        <div className="h-px bg-white/[0.08]" />
      </div>

      {/* ── Manifesto Section ────────────────────────────────────────── */}
      <section className="container-studio">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Manifesto</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-white">
              Rethinking startup creation from the content layer upward.
            </h2>
          </div>
          <div className="space-y-6 text-[#86868b] leading-relaxed text-sm">
            <p>
              We do not act as an agency or a consulting firm. We invest our own engineering talent, research resources, and design frameworks to validate products from first principles.
            </p>
            <p>
              Once validated and operational, we form independent corporate holdings with dedicated leadership, funding access, and market directives.
            </p>
          </div>
        </div>
      </section>

      <div className="container-studio my-36">
        <div className="h-px bg-white/[0.08]" />
      </div>

      {/* ── Interactive Venture Pipeline (GSAP/Framer Motion style) ───── */}
      <section id="pipeline" className="container-studio space-y-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Workflow</span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Venture Pipeline
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.5fr_2.5fr] items-start">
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
                <span className="font-mono text-xs font-semibold text-[#86868b]">{stage.step}</span>
                <div>
                  <h3 className="font-semibold text-white">{stage.title}</h3>
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-neutral-950 p-8 lg:p-10 min-h-[300px] flex flex-col justify-between">
            <div className="space-y-4">
              <span className="font-mono text-[10px] uppercase text-[#86868b]">Stage Details</span>
              <h4 className="font-serif text-3xl font-bold text-white">
                {pipelineStages[activePipelineStep].title}
              </h4>
              <p className="leading-relaxed text-[#86868b] text-sm">
                {pipelineStages[activePipelineStep].desc}
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-6 text-[10px] font-mono text-[#86868b]">
              <span>VALIDATION SCHEMA ACTIVE</span>
              <span>VERIFIED blue print</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-studio my-36">
        <div className="h-px bg-white/[0.08]" />
      </div>

      {/* ── Active Ventures with Cover Images ───────────────────────── */}
      <section id="ventures" className="container-studio space-y-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Holdings</span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Active Ventures
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {ventures.map((v) => (
            <div
              key={v.name}
              className="editorial-card rounded-2xl border border-white/[0.08] bg-neutral-950 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9] w-full bg-neutral-900 overflow-hidden border-b border-white/[0.08]">
                  <img
                    src={`/companies/${v.slug}.png`}
                    alt={v.name}
                    className="w-full h-full object-cover grayscale brightness-90"
                  />
                </div>

                <div className="p-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">
                      {v.category}
                    </span>
                    <span className="rounded-full bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-white">
                      {v.roadmap}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white">{v.name}</h3>
                  <p className="text-xs leading-relaxed text-[#86868b]">{v.description}</p>
                </div>
              </div>

              <div className="px-8 pb-8 pt-4 border-t border-white/[0.08] flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#86868b]">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: v.accentColor }} />
                  {v.status}
                </span>
                <a
                  href={MAIN_SITE_URL}
                  className="text-xs font-semibold text-white hover:underline"
                >
                  View Group Info →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="container-studio my-36">
        <div className="h-px bg-white/[0.08]" />
      </div>

      {/* ── Internal Platforms & Tooling ────────────────────────────── */}
      <section className="container-studio space-y-12">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr] items-start">
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Toolbox</span>
            <h2 className="font-serif text-3xl font-bold leading-tight text-white">
              Internal Reusable Platforms
            </h2>
            <p className="text-xs leading-relaxed text-[#86868b]">
              Every holding spins up on top of verified components, Edge templates, and local agent orchestrators, reducing production latency by months.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {internalPlatforms.map((p) => (
              <div key={p.name} className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.01] px-5 py-4">
                <div>
                  <h3 className="text-xs font-mono font-semibold text-white">{p.name}</h3>
                  <p className="text-[10px] text-[#86868b]">{p.type}</p>
                </div>
                <span className="rounded-full bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-mono text-white/60">
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-studio my-36">
        <div className="h-px bg-white/[0.08]" />
      </div>

      {/* ── Blueprint Explorer ────────────────────────────────────── */}
      <section id="blueprints" className="container-studio space-y-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Architecture</span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Blueprint Explorer
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {blueprints.map((bp) => (
            <div
              key={bp.code}
              className="editorial-card rounded-2xl border border-white/[0.08] bg-neutral-950 p-8 flex flex-col justify-between min-h-[200px]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#86868b]">{bp.code}</span>
                  <span className="rounded bg-white/[0.04] px-2 py-0.5 text-[9px] uppercase tracking-wider text-white/50">
                    {bp.type}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-white">{bp.title}</h3>
                <p className="text-[10px] leading-relaxed text-[#86868b]">Focus sectors: {bp.sectors}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="container-studio my-36">
        <div className="h-px bg-white/[0.08]" />
      </div>

      {/* ── Experimental Lab ──────────────────────────────────────── */}
      <section id="experiments" className="container-studio space-y-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Experimental Lab</span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Active R&D Sprints
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {experiments.map((exp) => (
            <div
              key={exp.title}
              className="editorial-card rounded-2xl border border-white/[0.08] bg-neutral-950 p-8 space-y-4"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#86868b]">
                {exp.type}
              </span>
              <h3 className="font-serif text-xl font-bold text-white">{exp.title}</h3>
              <p className="text-xs leading-relaxed text-[#86868b]">{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <Footer />
    </div>
  );
}
