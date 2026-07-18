import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, MessageSquare, Trophy } from 'lucide-react';
import { Footer } from './Footer';
import { StudioHeader } from './StudioHeader';

const MAIN_SITE_URL = 'https://theplotarmour.xyz';

const ecosystem = [
  'Builder Fellowship',
  'Academy',
  'Build',
  'Talent',
  'Community',
  'Open Source',
  'Research Labs',
  'Studio Services',
];

const fellowshipTracks = [
  'Engineering',
  'Design',
  'AI',
  'Product',
  'Marketing',
  'Operations',
  'HR',
  'Founder Office',
];

const academyTracks = [
  { title: 'Engineering', desc: 'Frontend systems, APIs, testing, deployment, code review, and GitHub workflows.' },
  { title: 'Design', desc: 'Research, interface systems, brand direction, prototypes, and critique rituals.' },
  { title: 'AI', desc: 'Prompt systems, agent workflows, automation, evaluation, and productized AI patterns.' },
  { title: 'Product', desc: 'Discovery, specifications, roadmap writing, analytics, and user feedback loops.' },
  { title: 'Marketing', desc: 'Positioning, launch campaigns, content systems, community growth, and GTM assets.' },
  { title: 'Operations', desc: 'SOPs, reporting, sprint hygiene, tooling, documentation, and cohort operations.' },
];

const buildProjects = [
  { name: 'VERITY', tasks: 12, status: 'Open', desc: 'Proof of work, trust layers, verification flows, and operator dashboards.' },
  { name: 'VEDA', tasks: 8, status: 'Open', desc: 'Learning intelligence, knowledge workflows, and factory-grade operating views.' },
  { name: 'KEYSTONE', tasks: 15, status: 'Open', desc: 'Workforce infrastructure, compliance surfaces, and internal admin systems.' },
  { name: 'CONVOKE', tasks: 0, status: 'Coming Soon', desc: 'Events, community coordination, fellowship networking, and demo day tooling.' },
];

const applicantStages = ['Applicants', 'Shortlisted', 'Interview', 'Accepted', 'Active', 'Graduated', 'Core Team'];

const applicants = [
  { name: 'Riya Sharma', track: 'Engineering', stage: 'Applicants' },
  { name: 'Kabir Rao', track: 'Design', stage: 'Shortlisted' },
  { name: 'Meera Iyer', track: 'AI', stage: 'Interview' },
  { name: 'Dev Nair', track: 'Product', stage: 'Accepted' },
  { name: 'Anika Sen', track: 'Marketing', stage: 'Active' },
  { name: 'Arjun Bose', track: 'Operations', stage: 'Graduated' },
  { name: 'Tara Menon', track: 'Founder Office', stage: 'Core Team' },
];

const dashboardStats = [
  ['XP', '1,240', 'Level 4 Builder'],
  ['Current Sprint', 'Studio V1', '3 tasks active'],
  ['Courses', '04 / 08', 'Resource paths'],
  ['Certificate', 'Ready', 'QR verification'],
];

const v1Scope = [
  'Landing page',
  'Fellowship page',
  'Apply form',
  'Applicant dashboard',
  'Admin applicant management',
  'Discord integration',
  'GitHub links',
  'Academy resource links',
  'Project board',
  'Task assignment',
  'Profile page',
  'Certificate generation',
];

const SectionRule = () => (
  <div className="container-studio my-32 md:my-40">
    <div className="h-px bg-white/[0.08]" />
  </div>
);

export function StudioHomepage() {
  const [activeTrack, setActiveTrack] = useState(0);

  return (
    <div className="min-h-screen bg-black text-[#f5f5f7] selection:bg-white/20 selection:text-white">
      <StudioHeader />

      <section className="relative flex min-h-screen flex-col justify-center pb-20 pt-40">
        <div className="container-studio">
          <div className="border-y border-white/[0.08] py-6">
            <div className="grid gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-[#86868b] md:grid-cols-3">
              <span>ISSUE NO. STUDIO-01</span>
              <span className="md:text-center">STATUS: BUILDER ECOSYSTEM</span>
              <span className="md:text-right">PLOTARMOUR GROUP</span>
            </div>
          </div>

          <div className="grid gap-12 py-16 lg:grid-cols-[1.55fr_0.85fr] lg:items-end">
            <div className="space-y-8">
              <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">
                Group Entry Point / Fellowship Infrastructure
              </span>
              <h1 className="text-balance font-serif text-[clamp(3.5rem,9vw,8rem)] font-bold leading-[0.92] tracking-tight text-white">
                PlotArmour Studio is the builder ecosystem.
              </h1>
              <p className="max-w-3xl font-serif text-xl italic leading-relaxed text-[#86868b] md:text-2xl">
                A platform where people learn, contribute to live products, earn verified proof, and become the talent layer behind Keystone, Verity, VEDA, and Convoke.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#apply" className="studio-button studio-button-primary rounded-md uppercase tracking-wider">
                  Apply to Fellowship
                </a>
                <a href="#build" className="studio-button studio-button-secondary rounded-md uppercase tracking-wider">
                  View Open Work
                </a>
              </div>
            </div>

            <div className="border border-white/[0.08] bg-neutral-950">
              <div className="border-b border-white/[0.08] px-6 py-4 font-mono text-[10px] uppercase tracking-[0.25em] text-[#86868b]">
                Studio Operating Map
              </div>
              <div className="divide-y divide-white/[0.08]">
                {ecosystem.map((item, index) => (
                  <div key={item} className="grid grid-cols-[44px_1fr] px-6 py-4 text-sm">
                    <span className="font-mono text-xs text-[#86868b]">{String(index + 1).padStart(2, '0')}</span>
                    <span className="font-semibold text-white">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="aspect-[21/9] overflow-hidden border border-white/[0.08] bg-neutral-900">
            <img src="/intern-banner.png" alt="PlotArmour Studio builders" className="h-full w-full object-cover grayscale brightness-75" />
          </div>
        </div>
      </section>

      <SectionRule />

      <section id="mission" className="container-studio">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Mission</span>
            <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-white md:text-5xl">
              Studio is no longer positioned as an agency first.
            </h2>
          </div>
          <div className="space-y-6 text-sm leading-relaxed text-[#86868b]">
            <p>
              The agency, design, development, brand, and AI services remain important, but they now sit inside a larger builder operating system. Studio becomes the entry point for fellows, contributors, mentors, open-source builders, and future core team members.
            </p>
            <p className="font-serif text-3xl italic leading-tight text-white md:text-5xl">
              "Learn by building the real company."
            </p>
          </div>
        </div>
      </section>

      <SectionRule />

      <section id="fellowship" className="container-studio space-y-12">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.4fr]">
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Builder Fellowship</span>
            <h2 className="font-serif text-4xl font-bold text-white md:text-5xl">Tracks, timeline, benefits, projects, FAQ, application.</h2>
            <p className="text-sm leading-relaxed text-[#86868b]">
              Fellows enter through a structured cohort, pick a track, complete starter assignments, and ship reviewed work into live PlotArmour products.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {fellowshipTracks.map((track) => (
              <div key={track} className="border border-white/[0.08] bg-white/[0.02] p-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#86868b]">Track</span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-white">{track}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionRule />

      <section id="academy" className="container-studio space-y-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Academy</span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-white md:text-5xl">Learning paths as operating manuals.</h2>
          </div>
          <div className="space-y-2">
            {academyTracks.map((track, index) => (
              <button
                key={track.title}
                type="button"
                onClick={() => setActiveTrack(index)}
                className={`grid w-full gap-4 border px-5 py-4 text-left transition-colors md:grid-cols-[180px_1fr] ${
                  activeTrack === index ? 'border-white/[0.18] bg-white/[0.05]' : 'border-white/[0.08] bg-transparent hover:bg-white/[0.03]'
                }`}
              >
                <span className="font-mono text-xs uppercase tracking-wider text-white">{track.title}</span>
                <span className="text-sm leading-relaxed text-[#86868b]">{track.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <SectionRule />

      <section id="build" className="container-studio space-y-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Build</span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-white md:text-5xl">Live products with visible contribution points.</h2>
          </div>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="studio-button studio-button-secondary rounded-md uppercase tracking-wider">
            <Github className="h-4 w-4" />
            GitHub Index
          </a>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {buildProjects.map((project) => (
            <div key={project.name} className="grid gap-6 py-8 md:grid-cols-[220px_1fr_140px] md:items-center">
              <div>
                <h3 className="font-serif text-3xl font-bold text-white">{project.name}</h3>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#86868b]">
                  {project.tasks ? `${project.tasks} open tasks` : 'Roadmap pending'}
                </p>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-[#86868b]">{project.desc}</p>
              <span className="font-mono text-[10px] uppercase tracking-wider text-white">{project.status}</span>
            </div>
          ))}
        </div>
      </section>

      <SectionRule />

      <section id="platform" className="container-studio space-y-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Authenticated Platform / Phase 2</span>
          <h2 className="mt-3 max-w-4xl font-serif text-4xl font-bold text-white md:text-5xl">
            Dashboard, learning, tasks, applications, profiles, and certificate verification.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {dashboardStats.map(([label, value, detail]) => (
            <div key={label} className="border border-white/[0.08] bg-neutral-950 p-6">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#86868b]">{label}</span>
              <strong className="mt-4 block font-serif text-3xl text-white">{value}</strong>
              <span className="mt-2 block text-xs text-[#86868b]">{detail}</span>
            </div>
          ))}
        </div>
      </section>

      <SectionRule />

      <section id="community" className="container-studio">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Community / Open Source / Talent</span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-white md:text-5xl">The social layer becomes proof of work.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [MessageSquare, 'Community', 'Discord, events, office hours, demo days, AMAs, and meetups.'],
              [Github, 'Open Source', 'Contribution guide, good first issues, project boards, and leaderboard.'],
              [Trophy, 'Talent', 'Builder profiles, certificates, portfolios, recommendations, and hall of fame.'],
            ].map(([Icon, title, desc]) => {
              const TypedIcon = Icon as typeof MessageSquare;
              return (
                <div key={title as string} className="border border-white/[0.08] bg-white/[0.02] p-6">
                  <TypedIcon className="mb-8 h-5 w-5 text-white" />
                  <h3 className="font-serif text-2xl font-bold text-white">{title as string}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#86868b]">{desc as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SectionRule />

      <section id="admin" className="container-studio space-y-12">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.8fr]">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Admin Panel</span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-white md:text-5xl">Operate the cohort from one command surface.</h2>
            <p className="mt-5 text-sm leading-relaxed text-[#86868b]">
              Applicant CRM, learning CMS, task management, mentor dashboards, certificate generator, and analytics.
            </p>
          </div>
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {applicantStages.map((stage) => (
              <div key={stage} className="min-h-44 border border-white/[0.08] bg-neutral-950 p-4">
                <h3 className="mb-4 font-mono text-[10px] uppercase tracking-wider text-[#86868b]">{stage}</h3>
                <div className="space-y-3">
                  {applicants.filter((applicant) => applicant.stage === stage).map((applicant) => (
                    <div key={applicant.name} className="border border-white/[0.08] bg-white/[0.03] p-3">
                      <strong className="block text-sm text-white">{applicant.name}</strong>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#86868b]">{applicant.track}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionRule />

      <section id="services" className="container-studio">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">V1 MVP / 2-3 Weeks</span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-white md:text-5xl">Enough to run the first cohort.</h2>
          </div>
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {v1Scope.map((item) => (
              <div key={item} className="flex items-center gap-3 border-b border-white/[0.08] pb-4 text-sm text-[#86868b]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionRule />

      <section id="apply" className="container-studio pb-32">
        <div className="grid gap-10 border-y border-white/[0.08] py-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#86868b]">Application Index</span>
            <h2 className="mt-3 font-serif text-5xl font-bold leading-tight text-white md:text-7xl">Build with PlotArmour.</h2>
          </div>
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-[#86868b]">
              The first implementation should capture applications, route fellows into tracks, expose open product tasks, and issue verified proof as the cohort progresses.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="/intern" className="studio-button studio-button-primary rounded-md uppercase tracking-wider">
                Open Application
              </a>
              <a href={MAIN_SITE_URL} target="_blank" rel="noreferrer" className="studio-button studio-button-secondary rounded-md uppercase tracking-wider">
                Group Ecosystem
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
