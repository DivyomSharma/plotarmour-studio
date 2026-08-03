/**
 * PlotArmour Studio — home content (source of truth).
 *
 * Content is modeled independently of layout (PRD §5/§7). Statuses use the
 * controlled vocabulary. No fabricated dates, metrics, customers, or venture
 * maturity — truthfulness outranks brand expression (decision hierarchy #2).
 */

import type { VentureStage, SemanticAccent } from "./types";
export type { VentureStage, SemanticAccent } from "./types";
// Ventures are sourced from the canonical content model (see ./data/ventures).
import { VENTURES } from "./data/ventures";
export { VENTURES };
export type { Venture } from "./types";

/** The 6 visible pipeline stages shown on the home (paused/archived omitted). */
export const HEADLINE_LINES = ["The operating system", "for venture creation."];

export const VENTURE_PIPELINE: { id: VentureStage; label: string }[] = [
  { id: "idea", label: "Idea" },
  { id: "research", label: "Research" },
  { id: "validation", label: "Validation" },
  { id: "build", label: "Build" },
  { id: "launch", label: "Launch" },
  { id: "scale", label: "Scale" },
];

/** Ecosystem diagram: Studio at center + six capability nodes (PRD §15.1). */
export interface EcosystemNode {
  id: string;
  label: string;
  description: string;
  href: string;
  accent: SemanticAccent;
}

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "research-lab",
    label: "Research Lab",
    description: "Evidence, problem framing, and market validation before any material bet.",
    href: "/research",
    accent: "research",
  },
  {
    id: "design-lab",
    label: "Design Lab",
    description: "Product UX, interface systems, brand, and service design.",
    href: "/design-system",
    accent: "journal",
  },
  {
    id: "engineering-lab",
    label: "Engineering Lab",
    description: "Web, platform, integrations, AI systems, and reliability.",
    href: "/engineering",
    accent: "engineering",
  },
  {
    id: "ventures",
    label: "Ventures",
    description: "Operating companies with roadmaps, ownership, and compounding value.",
    href: "/ventures",
    accent: "operations",
  },
  {
    id: "blueprint-library",
    label: "Blueprint Library",
    description: "Reusable, implementation-grade systems and templates.",
    href: "/blueprints",
    accent: "ai",
  },
  {
    id: "knowledge-base",
    label: "Knowledge Base",
    description: "Playbooks, SOPs, standards, and operating manuals.",
    href: "/knowledge",
    accent: "experiments",
  },
];

/** The seven-stage venture-building method (PRD §15.3). */
export interface MethodStage {
  index: number;
  name: string;
  question: string;
  inputs: string;
  activities: string;
  outputs: string;
  gate: string;
  owner: string;
}

export const METHOD_STAGES: MethodStage[] = [
  {
    index: 1,
    name: "Research",
    question: "Is there a real, evidenced problem worth solving?",
    inputs: "Field signals, customer conversations, market context.",
    activities: "Problem framing, market mapping, user research, opportunity sizing.",
    outputs: "Problem statement, evidence log, and a go / hold recommendation.",
    gate: "Evidence review",
    owner: "Research lead",
  },
  {
    index: 2,
    name: "Strategy",
    question: "What is the thesis, and where does this win?",
    inputs: "Validated problem, market map, ecosystem fit.",
    activities: "Venture thesis, category design, operating model, positioning.",
    outputs: "Strategy brief, business model, and success measures.",
    gate: "Thesis approval",
    owner: "Studio lead",
  },
  {
    index: 3,
    name: "Design",
    question: "What is the smallest system that proves the thesis?",
    inputs: "Strategy brief, key journeys, constraints.",
    activities: "Product UX, interface systems, brand direction, service design.",
    outputs: "Design system, key flows, and a testable prototype.",
    gate: "Design review",
    owner: "Design lead",
  },
  {
    index: 4,
    name: "Engineering",
    question: "Can we build it reliably and operate it?",
    inputs: "Approved design, architecture principles, integrations.",
    activities: "Platform build, integrations, QA, observability, AI stack.",
    outputs: "Working system, architecture map, and operational runbooks.",
    gate: "Readiness review",
    owner: "Engineering lead",
  },
  {
    index: 5,
    name: "Validation",
    question: "Does it work in the real world for real users?",
    inputs: "Working system, hypotheses, target users.",
    activities: "Pilots, validation reports, instrumentation, iteration.",
    outputs: "Validation evidence and a launch / iterate decision.",
    gate: "Validation gate",
    owner: "Venture lead",
  },
  {
    index: 6,
    name: "Launch",
    question: "Is it ready for people to depend on?",
    inputs: "Validated system, go-to-market plan, support model.",
    activities: "Launch operations, onboarding, documentation, monitoring.",
    outputs: "Live venture with a public availability statement.",
    gate: "Go / no-go",
    owner: "Venture lead",
  },
  {
    index: 7,
    name: "Scale",
    question: "How does it compound into a durable company?",
    inputs: "Live venture, usage signals, operating data.",
    activities: "Operating systems, team build, growth, reliability at scale.",
    outputs: "Roadmap, decision log, and a compounding operating company.",
    gate: "Quarterly review",
    owner: "Studio lead",
  },
];

/**
 * Documentation system entry points. The research / blueprint / knowledge
 * libraries publish as ventures reach validation — shown honestly as the
 * system that exists, not fabricated artefacts (PRD §15.4 availability rule).
 */
export interface DocSystemEntry {
  label: string;
  description: string;
  href: string;
  accent: SemanticAccent;
  state: string;
}

export const DOC_SYSTEM: DocSystemEntry[] = [
  {
    label: "Research",
    description: "Papers, field notes, market maps, and validation reports with named owners and sources.",
    href: "/research",
    accent: "research",
    state: "Publishing with each venture",
  },
  {
    label: "Blueprints",
    description: "Reusable, implementation-grade systems — architecture, flows, and downloads.",
    href: "/blueprints",
    accent: "ai",
    state: "Library in progress",
  },
  {
    label: "Knowledge",
    description: "Playbooks, SOPs, standards, and operating manuals organized by task.",
    href: "/knowledge",
    accent: "experiments",
    state: "Library in progress",
  },
];

/** Program cycle vocabulary (PRD §20.1). */
export type ProgramCycle =
  | "not announced"
  | "applications open"
  | "review in progress"
  | "cohort active"
  | "closed"
  | "waitlist";

export interface Program {
  name: string;
  purpose: string;
  commitment: string;
  cycle: ProgramCycle;
  href: string;
  external?: boolean;
}

export const PROGRAMS: Program[] = [
  {
    name: "Internship",
    purpose: "Structured tracks into active builds across AI, product, design, and brand.",
    commitment: "Remote, project-based, performance-led.",
    cycle: "applications open",
    href: "/intern",
  },
  {
    name: "Fellowship",
    purpose: "A deeper, work-first builder pathway contributing to real ventures.",
    commitment: "Cohort-based, mentor-guided.",
    cycle: "not announced",
    href: "/fellowship",
  },
  {
    name: "Academy",
    purpose: "Learning pathways, assignments, and progression toward builder work.",
    commitment: "Self-paced tracks.",
    cycle: "not announced",
    href: "/academy",
  },
  {
    name: "Community",
    purpose: "Events, office hours, and the wider builder network.",
    commitment: "Open participation.",
    cycle: "not announced",
    href: "/community",
  },
];

export const INTERNSHIP_TRACKS = [
  "AI Content Creation",
  "Web Development",
  "UI/UX & Graphic Design",
  "Digital Brand & Experience",
  "Research & Development",
  "Business Marketing Operations",
];

export const STUDIO = {
  name: "PlotArmour Studio",
  mission:
    "We build, validate, and launch physical-digital venture infrastructure.",

  status: "Actively building",
  ventureCount: VENTURES.length,
  mainSite: "https://theplotarmour.xyz",
  ventureEnquiry: "https://wa.me/8744069597",
  internshipForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSflq3iojscv-9dgWYQe55a3ScQqsNfgEbTqT_TnRRKDON3N2A/viewform?usp=dialog",
};

export const PROGRAM_CYCLE_LABEL: Record<ProgramCycle, string> = {
  "not announced": "Not announced",
  "applications open": "Applications open",
  "review in progress": "Review in progress",
  "cohort active": "Cohort active",
  closed: "Closed",
  waitlist: "Waitlist",
};

export const STAGE_LABEL: Record<VentureStage, string> = {
  idea: "Idea",
  research: "Research",
  validation: "Validation",
  build: "Build",
  launch: "Launch",
  scale: "Scale",
  paused: "Paused",
  archived: "Archived",
};

/** Plain-language availability shown as the venture's current status. */
export const AVAILABILITY_LABEL: Record<string, string> = {
  available: "Available",
  "in-development": "In development",
  researching: "Researching",
  "invite-only": "Invite-only",
};
