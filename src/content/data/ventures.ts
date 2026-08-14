import type { Venture } from "../types";

/**
 * The five operating ventures (portfolio spec, docs/studio-spec.md). These are
 * `public` — real and honestly staged. Record timestamps reflect when the record
 * was authored/updated; no fabricated traction, customers, or market figures
 * (PRD §2, §16.2). Candor and Battalion are early-stage: no stack is claimed
 * until each publishes one, so their detail pages show the Studio standard.
 */
const NOW = "2026-08-02";
const UPDATED = "2026-08-14";

export const VENTURES: Venture[] = [
  {
    kind: "venture",
    id: "venture-convoke",
    slug: "convoke",
    name: "Convoke",
    mark: "CV",
    domain: "Talent & community infrastructure",
    stage: "validation",
    status: "validation",
    availability: "researching",
    thesis:
      "Talent infrastructure connecting students, professionals, creators, communities, and organizations through opportunities and real-world participation.",
    problemStatement:
      "Students and early professionals lack a credible path from learning to real work, while organizations lack a trusted pipeline of demonstrated builders and a place to run their opportunities.",
    systemRole: "Infrastructure layer — the talent and community network that feeds the ecosystem.",
    focus: ["Events & hackathons", "Communities", "Internships & jobs", "Fellowships", "Opportunity marketplace"],
    currentPhase: 5,
    stack: [
      "Next.js 15",
      "TypeScript",
      "PostgreSQL (Supabase)",
      "Prisma",
      "Meilisearch",
      "Supabase Auth",
      "Supabase Realtime"
    ],
    accent: "ai",
    summary:
      "Talent and community infrastructure connecting students, professionals, and organizations through opportunities, events, and living portfolios.",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: UPDATED,
    canonicalPath: "/ventures/convoke",
    seoTitle: "Convoke — Talent & community infrastructure",
    seoDescription:
      "Convoke is PlotArmour Studio's talent and community infrastructure: events, hackathons, internships, fellowships, and an opportunity marketplace.",
    tags: ["talent", "community", "events"],
    relatedContentIds: ["venture-keystone", "venture-candor"],
  },
  {
    kind: "venture",
    id: "venture-keystone",
    slug: "keystone",
    name: "Keystone",
    mark: "KS",
    domain: "Enterprise workforce infrastructure",
    stage: "build",
    status: "building",
    availability: "in-development",
    thesis:
      "Reliable people, compliant operations, and scalable execution across the full workforce lifecycle — acquisition, deployment, management, payroll, and long-term support.",
    problemStatement:
      "Organizations that depend on deployed people juggle recruitment, compliance, payroll, and facility operations across disconnected vendors and spreadsheets, with no single accountable system.",
    systemRole: "Infrastructure layer — supplies the operating workforce other ventures deploy against.",
    focus: ["Contract & managed staffing", "Workforce deployment", "Payroll & compliance", "EOR", "Facility management"],
    currentPhase: 4,
    stack: [
      "Next.js 15",
      "TypeScript",
      "PostgreSQL (Supabase)",
      "Prisma",
      "Redis",
      "Temporal",
      "S3-Compatible Object Storage"
    ],
    accent: "operations",
    summary:
      "Enterprise workforce infrastructure for acquisition, deployment, payroll, compliance, EOR, and facility management.",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: UPDATED,
    canonicalPath: "/ventures/keystone",
    seoTitle: "Keystone — Enterprise workforce infrastructure",
    seoDescription:
      "Keystone is PlotArmour Studio's enterprise workforce infrastructure: acquisition, deployment, payroll, compliance, EOR, and facility management.",
    tags: ["workforce", "operations", "compliance"],
    relatedContentIds: ["venture-convoke"],
  },
  {
    kind: "venture",
    id: "venture-verity",
    slug: "verity",
    name: "Verity",
    mark: "VR",
    domain: "Enterprise operations platform",
    stage: "build",
    status: "building",
    availability: "in-development",
    thesis:
      "A configurable operating system for service-driven and operational businesses — customers, workforce, workflows, scheduling, inventory, quality, and analytics in one platform.",
    problemStatement:
      "Service and operational businesses run customers, staff, inventory, quality, and reporting across tools that don't talk to each other, so work and evidence fall through the gaps.",
    systemRole: "Operations layer — a modular operational engine configured per industry, from clinics and salons to workshops and small manufacturers.",
    focus: ["CRM & bookings", "Workforce & scheduling", "Workflows & tasks", "Inventory & assets", "Quality & compliance"],
    currentPhase: 4,
    stack: [
      "Next.js 15",
      "TypeScript",
      "PostgreSQL (Supabase)",
      "Prisma",
      "React Flow",
      "PostGIS",
      "Supabase Realtime"
    ],
    accent: "research",
    summary:
      "A configurable operating system for service and operational businesses: CRM, workforce, workflows, inventory, quality, and analytics in one platform.",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: UPDATED,
    canonicalPath: "/ventures/verity",
    seoTitle: "Verity — Enterprise operations platform",
    seoDescription:
      "Verity is PlotArmour Studio's enterprise operations platform: CRM, workforce, workflows, inventory, quality, and analytics, configured per industry.",
    tags: ["enterprise", "operations", "field", "manufacturing"],
    relatedContentIds: ["venture-keystone"],
  },
  {
    kind: "venture",
    id: "venture-candor",
    slug: "candor",
    name: "Candor",
    mark: "CD",
    domain: "Conversation-First AI",
    stage: "build",
    status: "building",
    availability: "in-development",
    thesis: "A conversation-first AI product centered around natural interaction rather than traditional productivity interfaces.",
    problemStatement: "Most AI applications force users into complex search, click, and configure cycles instead of natural conversational discovery.",
    systemRole: "Consumer layer — human-first interface for AI exploration and personality-aware interaction.",
    focus: ["AI Conversations", "Personality expressions", "Contextual memory", "Conversational discovery"],
    currentPhase: 4,
    stack: [
      "Next.js 15",
      "TypeScript",
      "PostgreSQL (Supabase)",
      "Prisma",
      "Meilisearch",
      "Supabase Auth",
      "Supabase Realtime"
    ],
    accent: "ai",
    summary: "A conversation-first AI product centered around natural interaction rather than traditional productivity interfaces.",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: "2026-08-02",
    updatedAt: "2026-08-02",
    canonicalPath: "/ventures/candor",
    seoTitle: "Candor — Conversation-first AI",
    seoDescription: "Candor is PlotArmour Studio's conversation-first AI application designed around conversational discovery.",
    tags: ["ai", "conversational", "consumer"],
    relatedContentIds: []
  },
  {
    kind: "venture",
    id: "venture-battalion",
    slug: "battalion",
    name: "Battalion",
    mark: "BT",
    domain: "Interactive Entertainment",
    stage: "build",
    status: "building",
    availability: "in-development",
    thesis: "Original interactive IP built on high-fidelity gameplay and community economies.",
    problemStatement: "Venture models often neglect consumer gaming IP, missing out on massive engagement and digital economy opportunities.",
    systemRole: "Entertainment layer — multiplayer gaming, interactive storytelling, and digital economies.",
    focus: ["Game design", "Gameplay programming", "Asset design", "Multiplayer networks", "In-game economies"],
    currentPhase: 4,
    stack: [
      "Next.js 15",
      "TypeScript",
      "PostgreSQL (Supabase)",
      "Prisma",
      "Supabase Auth",
      "Supabase Realtime"
    ],
    accent: "experiments",
    summary: "PlotArmour Studio's interactive entertainment and original gaming IP venture.",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: "2026-08-02",
    updatedAt: "2026-08-02",
    canonicalPath: "/ventures/battalion",
    seoTitle: "Battalion — Interactive entertainment",
    seoDescription: "Battalion is PlotArmour Studio's interactive gaming IP and multiplayer entertainment platform.",
    tags: ["gaming", "entertainment", "multiplayer"],
    relatedContentIds: []
  }
];
