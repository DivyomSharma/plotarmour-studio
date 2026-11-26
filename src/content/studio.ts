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
export const HEADLINE_LINES = ["The operating system", "for building", "and growing."];

/** Supporting line under the hero headline — names the four disciplines up front. */
export const HERO_SUPPORT =
  "Brand, design engineering, growth, and intelligence work as one execution layer — for our ventures and the companies we build with.";

/**
 * The four disciplines the Studio sells and staffs against. This is the
 * capability model the homepage, capability catalogue, and Engineering page all
 * read from, so the four stay identical wherever they are named.
 */
export interface Discipline {
  id: string;
  index: string;
  name: string;
  line: string;
  body: string;
  practices: string[];
  href: string;
  accent: SemanticAccent;
}

export const DISCIPLINES: Discipline[] = [
  {
    id: "brand",
    index: "01",
    name: "Brand",
    line: "Build brands people recognise, remember, and trust.",
    body: "Positioning and identity that hold up under scrutiny — not a logo, a system a company can operate with for years.",
    practices: ["Strategy & positioning", "Visual identity", "Art direction", "Brand systems"],
    href: "/capabilities",
    accent: "research",
  },
  {
    id: "design-engineering",
    index: "02",
    name: "Design Engineering",
    line: "Turn intent into products, platforms, and interfaces that ship.",
    body: "One discipline, not a handoff: interface design and the engineering that makes it real move together, from component system to production deploy.",
    practices: ["Product & UI/UX design", "Web apps & SaaS", "Design systems", "Platform engineering"],
    href: "/engineering",
    accent: "engineering",
  },
  {
    id: "growth",
    index: "03",
    name: "Growth",
    line: "Build the systems that acquire, convert, and compound.",
    body: "Distribution treated as engineering — instrumented funnels, repeatable campaigns, and conversion work that survives past a launch week.",
    practices: ["Acquisition & campaigns", "Content & SEO", "Conversion systems", "Lifecycle & retention"],
    href: "/capabilities",
    accent: "experiments",
  },
  {
    id: "intelligence",
    index: "04",
    name: "Intelligence",
    line: "Use research, data, and AI to make the next decision better.",
    body: "Agents, automations, and instrumentation applied where they remove real friction — with evaluation and human ownership, not novelty.",
    practices: ["AI agents & automation", "Data & instrumentation", "Research & experiments", "Systems integration"],
    href: "/experiments",
    accent: "ai",
  },
];

export const VENTURE_PIPELINE: { id: VentureStage; label: string }[] = [
  { id: "idea", label: "Idea" },
  { id: "research", label: "Research" },
  { id: "validation", label: "Validation" },
  { id: "build", label: "Build" },
  { id: "launch", label: "Launch" },
  { id: "scale", label: "Scale" },
];

/** Ecosystem diagram: Studio at center + its capability nodes (PRD §15.1). */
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
    href: "/venture-building",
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
    id: "capability-catalogue",
    label: "Capabilities",
    description: "The catalogue of what the Studio can execute, by discipline and outcome.",
    href: "/capabilities",
    accent: "ai",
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
 * The Studio's public platform standard — what this site itself is built on, and
 * the default a venture front-end starts from. Shown on a venture page only when
 * that venture has not published its own `stack`, and labelled as the Studio
 * standard so it never reads as a claim about the venture's internals.
 */
export const STUDIO_PLATFORM_STACK = [
  "TypeScript",
  "React",
  "Vite",
  "Tailwind CSS",
  "TanStack Query",
  "Radix UI",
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
    purpose: "Paid execution roles across business development, design, development, and growth.",
    commitment: "Remote, project-based, paid.",
    cycle: "applications open",
    href: "/intern",
  },
  {
    name: "Fellowship",
    purpose: "A deeper, work-first builder pathway contributing to real ventures.",
    commitment: "Cohort-based, mentor-guided. Register for the first cohort.",
    cycle: "waitlist",
    href: "/fellowship",
  },
];

/**
 * Planned Fellowship track areas. Single source for the tracks page and the
 * waitlist form — no cohort dates are implied until one is announced.
 */
export const FELLOWSHIP_TRACKS: { name: string; body: string }[] = [
  { name: "Product & interface", body: "Design and ship interface systems on a live venture." },
  { name: "Platform engineering", body: "Build and operate reliable product platforms and integrations." },
  { name: "AI & automation", body: "Apply agent workflows and evaluation to real operational problems." },
  { name: "Research & validation", body: "Frame problems, run validation, and produce evidence." },
  { name: "Brand & experience", body: "Shape naming, identity, and brand systems for a venture." },
  { name: "Operations", body: "Design operating systems for workforce, manufacturing, or field work." },
];

/**
 * The current, open internship roles — one per domain. Slugs back the
 * `/intern/:role` detail route; titles feed the apply-form dropdown via
 * `INTERNSHIP_TRACKS` below, so both stay in lockstep with this list.
 */
export interface InternshipRole {
  slug: string;
  title: string;
  category: string;
  priority?: string;
  /** ISO date the role went live — feeds JobPosting `datePosted`. */
  postedAt: string;
  pitch: string;
  responsibilities: string[];
  lookingFor: string[];
  goodToHave: string[];
  workedOn: string[];
  evaluation: string[];
  /** Overrides the generic agreement-page terms for this role. */
  agreementTerms?: {
    natureBullets: string[];
    compensation: string;
    roleStructure: string;
    reporting: string;
    closedClient: string;
    attribution: string;
    payment: string;
  };
}

export const INTERNSHIP_ROLES: InternshipRole[] = [
  {
    slug: "product-manager",
    title: "Product Manager Intern",
    category: "Product & Client Success",
    priority: "Now open",
    postedAt: "2026-09-30",
    pitch:
      "Own the journey from qualified prospect to client to a live Verity implementation.",
    responsibilities: [
      "Handle high-quality prospects passed on by the Sales & Outreach team",
      "Run client calls and understand their business and day-to-day workflows",
      "Demo and position Verity against what each client actually needs",
      "Close qualified prospects",
      "Map the client's workflow and carry out its initial implementation in Verity",
      "Coordinate with the product and tech team to turn requirements into work",
      "Collect client feedback and translate it into product improvements",
    ],
    lookingFor: [
      "Strong communicator — you can run a discovery call and a demo with equal ease",
      "Curious about how businesses run, and patient enough to map a workflow properly",
      "Ownership from first call to a working setup, not just the handoff",
      "Comfortable turning messy client input into clear requirements",
    ],
    goodToHave: [
      "Prior sales, customer-success, product, or operations exposure",
      "Familiarity with ERP, CRM, or workflow tools",
      "Comfort configuring software without writing code",
    ],
    workedOn: [
      "A discovery call and workflow map for a live prospect",
      "A tailored Verity demo built around one client's requirements",
      "An initial Verity setup for a new client, with feedback fed back to the product team",
    ],
    evaluation: [
      "Quality of discovery and how well the demo fits the client",
      "Conversion of qualified prospects into paying clients",
      "Accuracy and speed of the initial workflow implementation",
      "Clarity of the requirements and feedback passed to the product team",
    ],
    agreementTerms: {
      natureBullets: [
        "This internship is for training and skill development purposes only.",
        "It does not constitute employment and does not guarantee a job offer.",
        "Compensation includes a conditional monthly stipend plus uncapped performance bonuses, as set out below.",
      ],
      compensation:
        "Interns receive a ₹10,000 monthly stipend, provided the minimum eligibility criterion of 2 successful client conversions in that month is met. In addition, interns earn a 10% bonus on every successful conversion after their first two in that month. There is no cap on additional earnings — the stipend is a predictable baseline, and strong performance is rewarded on top of it.",
      roleStructure:
        "Everyone joins as a Product Manager Intern, working under the Founders' Office. Interns take qualified prospects passed on by the Sales & Outreach team through calls, demos, closing, and the initial Verity workflow implementation, coordinating with the product and tech team as needed. The stipend and bonus structure above applies uniformly to every intern in this role.",
      reporting:
        "Interns submit a daily report of their client calls, pipeline status, and implementation progress to the Founders' Office.",
      closedClient:
        "A lead counts as a successful conversion only when it becomes a paying client and PlotArmour has received 50% advance payment for the applicable project. Leads, positive responses, meetings, demos, proposals, verbal confirmations, or other stages before receipt of the 50% advance do not constitute a successful conversion.",
      attribution:
        "A client will be attributed to an Intern based on PlotArmour's official lead tracking, communication history, and internal attribution process. Where multiple individuals have interacted with the same prospect, including the Sales & Outreach team that passed the lead on, PlotArmour will determine the applicable attribution based on its records and internal process. PlotArmour's determination of attribution will be final for the purposes of calculating compensation.",
      payment:
        "The monthly stipend and any bonus earned will be calculated based on qualifying conversions during the applicable calendar month and will be paid to the Intern at the end of that month, subject to verification of client attribution and 50% advance receipt.",
    },
  },
];

/** Single source for the apply-form dropdown and the legacy schema page. */
export const INTERNSHIP_TRACKS = INTERNSHIP_ROLES.map((role) => role.title);

/**
 * A larger track library not currently open — activated in future hiring
 * drives. Display-only: not routed, not in the apply-form dropdown.
 */
export const FUTURE_INTERNSHIP_TRACKS: string[] = [
  "AI Automation Intern",
  "Business & Product Research Intern",
  "Project & Operations Intern",
  "Performance Marketing Intern",
  "Video & Media Production Intern",
  "Copywriting & Editorial Intern",
];

/**
 * Studio leadership roster — single source for the Team page and the
 * homepage leadership preview. Titles are used exactly as given; no
 * fabricated bios, portraits, or venture attributions.
 */
export interface Leader {
  name: string;
  /** Portrait file name in /images/leadership. */
  slug: string;
  title: string;
  linkedin?: string;
  /** Member of the Founders' Office. */
  foundersOffice?: boolean;
}

export const LEADERSHIP: Leader[] = [
  { name: "Divyom Sharma", slug: "divyom-sharma", title: "Founder & CEO", linkedin: "https://www.linkedin.com/in/divyomsharma/", foundersOffice: true },
  { name: "Nakshatra Aggarwal", slug: "nakshatra-aggarwal", title: "Co-Founder & CEO", linkedin: "https://www.linkedin.com/in/nakshatra-aggarwal/", foundersOffice: true },
  { name: "Shubhankar Rakshit", slug: "shubhankar-rakshit", title: "CFO", linkedin: "https://www.linkedin.com/in/shubhankar-rakshit-ab36012aa/", foundersOffice: true },
  { name: "Ayushmaan Gaur", slug: "ayushmaan-gaur", title: "COO", linkedin: "https://www.linkedin.com/in/ayushmaan-gaur-20b544321/", foundersOffice: true },
];

export const FOUNDERS_OFFICE = LEADERSHIP.filter((leader) => leader.foundersOffice);

/** Names the live team sheet must not list: leaders (shown as cards) and people removed from the site. */
export const ROSTER_EXCLUDED_NAMES = new Set(
  [...LEADERSHIP.map((leader) => leader.name), "Rishit Sansanwal", "Ujjwal Khera"].map((name) => name.toLowerCase()),
);

export const STUDIO = {
  name: "PlotArmour Studio",
  mission:
    "Ideas into reality. We build brands, products, technology and businesses.",

  status: "Actively building",
  ventureCount: VENTURES.length,
  mainSite: "https://plotarmour.in",
  ventureEnquiry: "https://wa.me/8744069597",
  careerEmail: "career.theplotarmour@gmail.com",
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
