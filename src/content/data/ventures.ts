import type { Venture } from "../types";

/**
 * The four operating ventures. These are `public` — real and honestly staged.
 * Record timestamps reflect when the content record was authored/updated; no
 * fabricated traction, customers, or market figures (PRD §2, §16.2).
 */
const NOW = "2026-08-02";

export const VENTURES: Venture[] = [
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
      "Reliable people, compliant operations, and scalable execution across recruitment, payroll, compliance, deployment, and long-term workforce support.",
    problemStatement:
      "Organizations that depend on deployed people juggle recruitment, compliance, payroll, and facility operations across disconnected vendors and spreadsheets, with no single accountable system.",
    systemRole: "Infrastructure layer — supplies the operating workforce other ventures deploy against.",
    focus: ["Contract staffing", "Managed workforce", "Payroll & compliance", "EOR", "Facility management"],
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
      "Enterprise workforce infrastructure for recruitment, deployment, payroll, compliance, EOR, and facility management.",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: NOW,
    canonicalPath: "/ventures/keystone",
    seoTitle: "Keystone — Enterprise workforce infrastructure",
    seoDescription:
      "Keystone is PlotArmour Studio's enterprise workforce infrastructure: recruitment, deployment, payroll, compliance, EOR, and facility management.",
    tags: ["workforce", "operations", "compliance"],
    relatedContentIds: ["venture-convoke"],
  },
  {
    kind: "venture",
    id: "venture-veda",
    slug: "veda",
    name: "VEDA",
    mark: "VD",
    domain: "Manufacturing operations",
    stage: "build",
    status: "building",
    availability: "in-development",
    thesis:
      "A production-first operating system for manufacturers moving beyond spreadsheets, paper registers, and disconnected workflows.",
    problemStatement:
      "Manufacturers and MSMEs run production, quality, inventory, and dispatch across paper, WhatsApp, and spreadsheets, losing visibility and control on the shop floor.",
    systemRole: "Operations layer — production planning, quality, inventory, and dispatch for physical work.",
    focus: ["Production planning", "Quality control", "Inventory", "Attendance", "Dispatch"],
    currentPhase: 4,
    stack: [
      "Next.js 15",
      "TypeScript",
      "PostgreSQL (Supabase)",
      "Prisma",
      "PWA + Service Workers",
      "IndexedDB",
      "Supabase Realtime"
    ],
    accent: "engineering",
    summary:
      "A production-first operating system for manufacturers: planning, quality, inventory, attendance, and dispatch in one place.",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: NOW,
    canonicalPath: "/ventures/veda",
    seoTitle: "VEDA — Manufacturing operations platform",
    seoDescription:
      "VEDA is PlotArmour Studio's production-first manufacturing operating system: planning, quality, inventory, attendance, and dispatch.",
    tags: ["manufacturing", "operations"],
    relatedContentIds: ["venture-verity"],
  },
  {
    kind: "venture",
    id: "venture-verity",
    slug: "verity",
    name: "Verity",
    mark: "VR",
    domain: "Enterprise operations",
    stage: "build",
    status: "building",
    availability: "in-development",
    thesis:
      "An operating system for service-driven organizations: field operations, CRM, inspections, dashboards, automation, and reporting in one place.",
    problemStatement:
      "Service businesses coordinate field teams, clients, inspections, and reporting across tools that do not talk to each other, so work and evidence fall through the gaps.",
    systemRole: "Operations layer — configurable workflow and field execution for service businesses.",
    focus: ["Client operations", "Field operations", "CRM", "Workflow builder", "Dashboards"],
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
      "An operating system for service-driven organizations: field operations, CRM, inspections, dashboards, automation, and reporting.",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: NOW,
    canonicalPath: "/ventures/verity",
    seoTitle: "Verity — Enterprise operations platform",
    seoDescription:
      "Verity is PlotArmour Studio's operating system for service businesses: field operations, CRM, inspections, dashboards, and reporting.",
    tags: ["enterprise", "operations", "field"],
    relatedContentIds: ["venture-veda"],
  },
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
      "Talent infrastructure connecting students, professionals, and organizations through opportunities, events, fellowships, internships, and living portfolios.",
    problemStatement:
      "Students and early professionals lack a credible path from learning to real work, while organizations lack a trusted pipeline of demonstrated builders.",
    systemRole: "Infrastructure layer — the talent and community network that feeds the ecosystem.",
    focus: ["Events", "Communities", "Fellowships", "Internships", "Talent discovery"],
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
      "Talent and community infrastructure connecting students, professionals, and organizations through opportunities and living portfolios.",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: NOW,
    canonicalPath: "/ventures/convoke",
    seoTitle: "Convoke — Talent & community infrastructure",
    seoDescription:
      "Convoke is PlotArmour Studio's talent and community infrastructure: events, fellowships, internships, and living portfolios.",
    tags: ["talent", "community"],
    relatedContentIds: ["venture-keystone"],
  },
];
