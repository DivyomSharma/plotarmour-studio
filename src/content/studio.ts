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
export const HEADLINE_LINES = ["The operating system", "for building and growing."];

/** Supporting line under the hero headline — names the four disciplines up front. */
export const HERO_SUPPORT =
  "Brand, design engineering, growth, and intelligence — four disciplines run as one execution layer, for our own ventures and for the companies we build with.";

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
    slug: "business-development",
    title: "Client Acquisition Intern",
    category: "Business Development",
    priority: "Highest priority",
    pitch: "Build and manage the pipeline behind Studio's next clients.",
    responsibilities: [
      "Research prospects and identify businesses worth reaching out to",
      "Run LinkedIn and email outreach, with disciplined follow-ups",
      "Maintain the CRM and pipeline so nothing falls through",
      "Understand what a prospect actually needs before pitching anything",
      "Coordinate initial conversations and meetings",
      "Support proposal drafts with research and context",
      "Run and track client-acquisition experiments",
    ],
    lookingFor: [
      "Proactive — you start outreach without being told to",
      "Comfortable communicating with strangers, in writing and on calls",
      "Persistent without being spammy",
      "Commercially curious — you want to know how a business actually works",
    ],
    goodToHave: [
      "Prior outreach, sales, or founder-adjacent experience",
      "Comfort with LinkedIn, email tooling, and web research",
    ],
    workedOn: [
      "A prospect list for a client vertical the Studio is entering",
      "An outreach sequence tested and iterated over real replies",
      "Meeting notes and proposal context for a live deal",
    ],
    evaluation: [
      "Quality and relevance of prospect research",
      "Reliability of follow-through on outreach and meetings",
      "Ownership of the pipeline, not just individual tasks",
      "Clarity of communication with prospects and the team",
    ],
    agreementTerms: {
      natureBullets: [
        "This internship is for training and skill development purposes only.",
        "It does not constitute employment and does not guarantee a job offer.",
        "There is no fixed monthly stipend or guaranteed salary. All earnings are performance-based, as set out below.",
      ],
      compensation:
        "Compensation is performance-based: 10–15% of the closed deal value for every client you successfully acquire, depending on your assigned role (see Role Structure below). PlotArmour's average client project value is approximately ₹1,00,000, which typically works out to roughly ₹10,000–₹15,000 per closed client. Earnings therefore scale directly with the number and value of clients closed — there is no cap.",
      roleStructure:
        "Everyone starts as a Client Acquisition Intern. After the onboarding assignment, based on performance, PlotArmour assigns each intern as either a Junior Outreach Officer or a Senior Outreach Officer. A Junior Outreach Officer works independently under a Senior Outreach Officer and earns 15% on every client they personally close. A Senior Outreach Officer leads a small team of 4–5 Junior Outreach Officers and earns 10% on every client closed by any member of their team, in addition to any they close directly.",
      reporting:
        "A Senior Outreach Officer is responsible for their team: reviewing daily reports submitted by their Junior Outreach Officers and submitting a consolidated weekly report to the Founders' Office.",
      closedClient:
        "For the purposes of performance-based compensation, a client will be considered successfully closed only after PlotArmour has received the required advance payment for the applicable project. Leads, positive responses, meetings, proposals, verbal confirmations, or other stages before receipt of the advance payment do not constitute a closed client.",
      attribution:
        "A client will be attributed to an Intern based on PlotArmour's official lead tracking, outreach records, communication history, and internal attribution process. Where multiple individuals have interacted with the same prospect, PlotArmour will determine the applicable attribution based on its records and internal process. PlotArmour's determination of attribution will be final for the purposes of calculating performance compensation.",
      payment:
        "Eligible performance compensation will be calculated based on qualifying clients closed during the applicable calendar month and will be paid to the Intern at the end of that month, subject to verification of client attribution and payment receipt.",
    },
  },
  {
    slug: "design",
    title: "Product & Brand Design Intern",
    category: "Design",
    pitch: "Ship interface and brand work for Studio clients and PlotArmour ventures.",
    responsibilities: [
      "Design UI/UX for product and client interfaces",
      "Contribute to brand systems — identity, guidelines, applied assets",
      "Produce social and marketing creatives",
      "Build presentations and client-facing decks",
      "Extend and maintain design systems",
      "Execute design work directly on client engagements",
    ],
    lookingFor: [
      "A working process, not just visual taste",
      "Comfort taking a brief and shipping something usable from it",
      "Attention to typography, spacing, and hierarchy",
    ],
    goodToHave: [
      "Experience with a design system or component library",
      "Motion or prototyping skills",
    ],
    workedOn: [
      "A client website or product interface, end to end",
      "A brand system extension for a PlotArmour venture",
      "Marketing creatives for an active campaign",
    ],
    evaluation: [
      "Craft — does the work hold up under scrutiny",
      "Speed from brief to shippable draft",
      "Ability to take and apply feedback",
      "Consistency with the system you're working inside",
    ],
  },
  {
    slug: "development",
    title: "Full-Stack Development Intern",
    category: "Development",
    pitch: "Ship working software, not just tutorials.",
    responsibilities: [
      "Build frontend features for client and venture products",
      "Build and maintain backend services and APIs",
      "Work with databases and data models directly",
      "Integrate third-party services and AI-enabled features",
      "Contribute to internal tools alongside client work",
      "Ship to production, not just to a branch",
    ],
    lookingFor: [
      "Evidence you've shipped something real — a repo, a deployed app",
      "Comfort reading and working inside an existing codebase",
      "Willingness to ask when something is unclear, before guessing",
    ],
    goodToHave: [
      "Experience with Next.js, TypeScript, or Supabase",
      "Exposure to AI/agent integrations",
    ],
    workedOn: [
      "A feature shipped on a client website or SaaS product",
      "An internal tool used by the Studio team",
      "An integration wiring a third-party API into a live product",
    ],
    evaluation: [
      "Working software over polished intentions",
      "Code that the next person can read and extend",
      "Reliability — what you commit to, you deliver",
      "Ability to learn a new part of the stack quickly",
    ],
  },
  {
    slug: "growth-content",
    title: "Growth & Content Intern",
    category: "Content & Growth",
    pitch: "Build the content and distribution systems behind Studio and venture growth.",
    responsibilities: [
      "Produce social content and content strategy",
      "Write case studies and brand communication",
      "Build and run campaigns across channels",
      "Own distribution, not just creation",
      "Produce lead-generation content",
      "Run growth experiments and track performance",
    ],
    lookingFor: [
      "Writing or content instincts backed by actual output",
      "Comfort with data — you check what worked, not just what shipped",
      "Curiosity about audience and distribution, not just aesthetics",
    ],
    goodToHave: [
      "Experience running a content calendar or campaign end to end",
      "Basic analytics fluency",
    ],
    workedOn: [
      "A case study for a shipped client or venture project",
      "A campaign run across one or more channels",
      "A growth experiment with a measured outcome",
    ],
    evaluation: [
      "Output that ships on a cadence, not in bursts",
      "Distribution thinking, not just content creation",
      "Clarity of writing and brand voice",
      "Willingness to track and learn from performance",
    ],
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
  title: string;
}

export const LEADERSHIP: Leader[] = [
  { name: "Divyom Sharma", title: "Founder & CEO" },
  { name: "Nakshatra Aggarwal", title: "Founder & CEO" },
  { name: "Ayushmaan Gaur", title: "COO" },
  { name: "Shubhankar Rakshit", title: "CFO" },
  { name: "Rishit Sansanwal", title: "CTO" },
  { name: "Ujjwal Khera", title: "CSCO" },
];

export const STUDIO = {
  name: "PlotArmour Studio",
  mission:
    "We build, validate, and launch physical-digital venture infrastructure.",

  status: "Actively building",
  ventureCount: VENTURES.length,
  mainSite: "https://theplotarmour.xyz",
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
