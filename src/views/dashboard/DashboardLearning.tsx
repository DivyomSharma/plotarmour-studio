import { useState } from "react";
import { AppLayout } from "@/components/app/AppLayout";
import { DASHBOARD_NAV } from "@/content/appNav";
import { BookOpen, CheckCircle, ExternalLink, Award, FileSpreadsheet, Compass } from "lucide-react";

interface SyllabusItem {
  title: string;
  desc: string;
}

interface DomainSyllabus {
  foundation: SyllabusItem[];
  specialization: SyllabusItem[];
  externalCertifications: { name: string; platform: string; link: string }[];
}

const SYLLABI: Record<string, DomainSyllabus> = {
  Engineering: {
    foundation: [
      { title: "Programming Fundamentals", desc: "Data structures, algorithms, and logical flow control." },
      { title: "Git & Version Control", desc: "Branching models, pull requests, conflicts, and GitHub workflows." },
      { title: "Web Architecture", desc: "HTTP, request lifecycle, Client-Server model, and API design." },
      { title: "SQL & Databases", desc: "Schema design, normalization, transactions, and indexing." },
    ],
    specialization: [
      { title: "Frontend Engineering", desc: "React, Next.js, TypeScript, TailwindCSS, and state management." },
      { title: "Backend Systems", desc: "Node.js, REST & GraphQL APIs, caching, and database queries." },
      { title: "AI & LLM Applications", desc: "Python, vector databases, embeddings, and prompt engineering." },
      { title: "QA & Automation Testing", desc: "Unit tests, integration tests, E2E testing, and CI/CD pipelines." },
    ],
    externalCertifications: [
      { name: "Responsive Web Design", platform: "freeCodeCamp", link: "https://www.freecodecamp.org/" },
      { name: "Microsoft Certified: Azure Fundamentals", platform: "Microsoft Learn", link: "https://learn.microsoft.com/" },
      { name: "AWS Certified Cloud Practitioner", platform: "AWS Skill Builder", link: "https://aws.amazon.com/training/" },
    ],
  },
  "Product & Design": {
    foundation: [
      { title: "Design Thinking", desc: "Empathize, define, ideate, prototype, and test methodologies." },
      { title: "UX Design Principles", desc: "Visual hierarchy, usability laws, heuristic evaluation, and wireframing." },
      { title: "User Research", desc: "User interviews, persona creation, card sorting, and usability testing." },
      { title: "Information Architecture", desc: "Sitemaps, user flows, navigation design, and search schemas." },
    ],
    specialization: [
      { title: "UI & Interaction Design", desc: "Figma advanced auto-layout, components, variables, and high-fidelity prototyping." },
      { title: "Design Systems", desc: "Design tokens, atomic design, multi-platform component libraries." },
      { title: "Product Management", desc: "PRD writing, user stories, product roadmapping, and agile sprints." },
      { title: "Product Analytics", desc: "Funnel analysis, user retention tracking, and cohort analytics." },
    ],
    externalCertifications: [
      { name: "Google UX Design Professional Certificate", platform: "Coursera", link: "https://www.coursera.org/professional-certificates/google-ux-design" },
      { name: "IBM Product Management Certificate", platform: "Coursera", link: "https://www.coursera.org/professional-certificates/ibm-product-manager" },
      { name: "Figma Creator Credentials", platform: "Figma Education", link: "https://www.figma.com/education/" },
    ],
  },
  Creative: {
    foundation: [
      { title: "Visual Communication", desc: "Visual storytelling, structure, symmetry, and layouts." },
      { title: "Color Theory & Typography", desc: "Palette creation, typographic pairing, hierarchy, and kerning." },
      { title: "Composition & Form", desc: "Proportions, grids, balance, and spatial contrast." },
    ],
    specialization: [
      { title: "Graphic & Brand Design", desc: "Logo design, style guides, asset exports, and vector graphics in Illustrator." },
      { title: "Video & Motion Design", desc: "Video editing in Premiere Pro, timeline keyframes, and After Effects motion graphics." },
      { title: "3D Art & Assets", desc: "3D modeling, texturing, lighting, and asset importing for interactive web apps." },
      { title: "Creative Direction", desc: "Moodboarding, thematic campaigns, and brand-aligned art direction." },
    ],
    externalCertifications: [
      { name: "Adobe Certified Professional (Photoshop/Illustrator)", platform: "Certiport", link: "https://certiport.pearsonvue.com/Certifications/Adobe/" },
      { name: "DaVinci Resolve Certification", platform: "Blackmagic Design", link: "https://www.blackmagicdesign.com/products/davinciresolve/training" },
      { name: "Canva Design School Credentials", platform: "Canva", link: "https://www.canva.com/designschool/" },
    ],
  },
  "Marketing & Growth": {
    foundation: [
      { title: "Marketing Psychology", desc: "Consumer behavior models, copywriting hooks, and retention loops." },
      { title: "Digital Marketing Basics", desc: "Channels, conversion rates, customer acquisition cost (CAC), and LTV." },
      { title: "Content Strategy", desc: "Editorial planning, blogging, voice and tone guides, and distribution." },
    ],
    specialization: [
      { title: "Search Engine Optimization (SEO)", desc: "Keyword research, technical SEO, on-page optimization, and audit mapping." },
      { title: "Performance Marketing", desc: "Meta ads manager, Google PPC campaigns, budget bidding, and CAC scaling." },
      { title: "Social Media & Community", desc: "Viral frameworks, social distribution channels, and community moderating." },
      { title: "Marketing Analytics", desc: "Google Analytics 4, UTM tracking, attribution modeling, and conversion funnels." },
    ],
    externalCertifications: [
      { name: "Google Analytics Individual Qualification (GAIQ)", platform: "Google Skillshop", link: "https://skillshop.google.com/" },
      { name: "HubSpot Digital Marketing Certification", platform: "HubSpot Academy", link: "https://academy.hubspot.com/" },
      { name: "Meta Certified Media Buying Professional", platform: "Meta Blueprint", link: "https://www.facebook.com/business/learn/certification" },
    ],
  },
  "Business & Operations": {
    foundation: [
      { title: "Business Strategy", desc: "Market sizing, competitive benchmarking, and SWOT frameworks." },
      { title: "Professional Communication", desc: "Client messaging, proposal drafting, status reporting, and negotiations." },
      { title: "Operations Basics", desc: "Process optimization, workflow mapping, and bottleneck analysis." },
    ],
    specialization: [
      { title: "Business Development & Sales", desc: "Lead generation pipelines, CRM management, cold pitches, and client success." },
      { title: "Operations Engineering", desc: "Internal tools, database exports, task automation, and team setups." },
      { title: "Talent Acquisition & Hiring", desc: "Screening profiles, scheduling, and onboarding operations." },
      { title: "Market Research", desc: "Industry analysis, primary surveys, secondary literature review, and reports." },
    ],
    externalCertifications: [
      { name: "Inbound Sales Certification", platform: "HubSpot Academy", link: "https://academy.hubspot.com/" },
      { name: "Salesforce Associate Certification", platform: "Salesforce Trailhead", link: "https://trailhead.salesforce.com/" },
      { name: "Google Project Management Certificate", platform: "Coursera", link: "https://www.coursera.org/professional-certificates/google-project-management" },
    ],
  },
};

const CORE_MODULES = [
  { title: "Studio Culture", desc: "PlotArmour values: async accountability, speed, and high-fidelity output." },
  { title: "Product Thinking", desc: "Focusing on user value, minimalism, and eliminating feature bloat." },
  { title: "Version Control & Git", desc: "The branch-commit-PR pipeline for absolute collaboration." },
  { title: "AI-Assisted Productivity", desc: "Using LLM systems to write code, design, and draft documentation efficiently." },
  { title: "Async Communication", desc: "Using PRs, logs, and written records instead of synchronous alignment loops." },
];

export default function DashboardLearning() {
  const [activeDomain, setActiveDomain] = useState<keyof typeof SYLLABI>("Engineering");
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const toggleLesson = (title: string) => {
    setCompletedLessons((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const currentSyllabus = SYLLABI[activeDomain];

  return (
    <AppLayout title="Learning · PlotArmour Studio" section="Builder workspace" nav={DASHBOARD_NAV}>
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Fellowship Curriculum</h1>
        <p className="text-sm text-subtle">
          Complete Core lessons, specialize in your domain, and earn recognized industry credentials.
        </p>
      </div>

      {/* Domain Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-1.5 border-b border-[var(--hairline)] pb-3">
        {(Object.keys(SYLLABI) as Array<keyof typeof SYLLABI>).map((domain) => (
          <button
            key={domain}
            onClick={() => setActiveDomain(domain)}
            className={`rounded-md px-3.5 py-1.5 font-mono text-xs transition-colors ${
              activeDomain === domain
                ? "bg-ink text-surface-0 font-semibold"
                : "bg-surface-1 text-subtle hover:bg-surface-2 hover:text-ink"
            }`}
          >
            {domain}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        {/* Left Column: Curriculum Content */}
        <div className="space-y-8">
          {/* 1. Core Modules */}
          <section className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Compass className="h-5 w-5 text-engineering" />
              <h2 className="font-display text-lg font-semibold text-ink">01 — PlotArmour Core (All Domains)</h2>
            </div>
            <p className="text-[13px] text-subtle mb-5 leading-relaxed">
              Every Fellow starts here. These foundational modules establish our shared operating standards.
            </p>
            <div className="divide-y divide-[var(--hairline)]">
              {CORE_MODULES.map((mod) => (
                <div key={mod.title} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                  <input
                    type="checkbox"
                    checked={completedLessons.includes(mod.title)}
                    onChange={() => toggleLesson(mod.title)}
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-ink focus:ring-ink"
                  />
                  <div>
                    <h3 className={`text-[13px] font-semibold ${completedLessons.includes(mod.title) ? "text-subtle line-through" : "text-ink"}`}>
                      {mod.title}
                    </h3>
                    <p className="text-[12px] text-subtle mt-0.5 leading-relaxed">{mod.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Domain Foundation */}
          <section className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-research" />
              <h2 className="font-display text-lg font-semibold text-ink">02 — {activeDomain} Foundation</h2>
            </div>
            <p className="text-[13px] text-subtle mb-5 leading-relaxed">
              Domain fundamentals required before proceeding to specialize.
            </p>
            <div className="divide-y divide-[var(--hairline)]">
              {currentSyllabus.foundation.map((item) => (
                <div key={item.title} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                  <input
                    type="checkbox"
                    checked={completedLessons.includes(item.title)}
                    onChange={() => toggleLesson(item.title)}
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-ink focus:ring-ink"
                  />
                  <div>
                    <h3 className={`text-[13px] font-semibold ${completedLessons.includes(item.title) ? "text-subtle line-through" : "text-ink"}`}>
                      {item.title}
                    </h3>
                    <p className="text-[12px] text-subtle mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Specialization */}
          <section className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileSpreadsheet className="h-5 w-5 text-operations" />
              <h2 className="font-display text-lg font-semibold text-ink">03 — {activeDomain} Specialization</h2>
            </div>
            <p className="text-[13px] text-subtle mb-5 leading-relaxed">
              Advanced modules corresponding to your chosen specialized track focus.
            </p>
            <div className="divide-y divide-[var(--hairline)]">
              {currentSyllabus.specialization.map((item) => (
                <div key={item.title} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                  <input
                    type="checkbox"
                    checked={completedLessons.includes(item.title)}
                    onChange={() => toggleLesson(item.title)}
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-ink focus:ring-ink"
                  />
                  <div>
                    <h3 className={`text-[13px] font-semibold ${completedLessons.includes(item.title) ? "text-subtle line-through" : "text-ink"}`}>
                      {item.title}
                    </h3>
                    <p className="text-[12px] text-subtle mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Recommendations & Certificate status */}
        <div className="space-y-6">
          {/* External Certifications */}
          <section className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
            <h3 className="font-display text-sm font-semibold text-ink mb-1">Recommended Credentials</h3>
            <p className="text-[12px] text-subtle leading-relaxed mb-4">
              Earn at least one recognized external credential to supplement your PlotArmour portfolio:
            </p>
            <div className="space-y-3">
              {currentSyllabus.externalCertifications.map((cert) => (
                <a
                  key={cert.name}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-md border border-[var(--hairline)] bg-surface-0 p-3 transition-colors hover:border-[var(--hairline-strong)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-ink group-hover:text-ink">{cert.name}</span>
                    <ExternalLink className="h-3 w-3 text-subtle group-hover:text-ink" />
                  </div>
                  <span className="text-[10px] text-subtle mt-1 font-mono">{cert.platform}</span>
                </a>
              ))}
            </div>
          </section>

          {/* Graduation status */}
          <section className="rounded-lg border border-engineering/20 bg-engineering/5 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Award className="h-5 w-5 text-engineering" />
              <h3 className="font-display text-sm font-semibold text-ink">Graduation Checklist</h3>
            </div>
            <p className="text-[12px] text-subtle leading-relaxed mb-4">
              Your official **PlotArmour Fellowship Certificate** is unlocked when the following criteria are completed and reviewed:
            </p>
            <ul className="space-y-2.5 text-[12px] text-subtle">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-engineering shrink-0" />
                Complete all PlotArmour Core modules.
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-engineering shrink-0" />
                Complete domain Foundation & Specialization.
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-engineering shrink-0" />
                Complete 1+ recommended external credential.
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-engineering shrink-0" />
                Ship a real product contribution.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </AppLayout>
  );
}
