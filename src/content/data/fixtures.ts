import type {
  ResearchItem,
  Blueprint,
  KnowledgeEntry,
  Person,
  Program,
  Update,
} from "../types";

/**
 * Scaffolding fixtures for the non-venture entities. These are `draft` — they
 * exercise the data layer (index/detail/search/metadata) but never render on
 * public surfaces (isPublic() excludes them), so no fabricated research,
 * blueprints, people, or claims are published (PRD §2, §13.2). The internship
 * program is the exception: it is real and `public`.
 */
const NOW = "2026-08-02";

export const RESEARCH: ResearchItem[] = [
  {
    kind: "research",
    id: "research-workforce-compliance-map",
    slug: "workforce-compliance-map",
    type: "market-map",
    title: "Workforce compliance operating map",
    abstract:
      "A structured map of the actors, obligations, and failure points in deployed-workforce compliance, used to frame Keystone's problem space.",
    authors: [{ id: "person-studio-lead", name: "Studio Research" }],
    reviewerId: "person-studio-lead",
    category: "Workforce",
    version: "0.1.0",
    status: "draft",
    references: [],
    body: "Draft scaffolding record — not yet published.",
    summary:
      "A structured map of actors, obligations, and failure points in deployed-workforce compliance, framing Keystone's problem space.",
    visibility: "draft",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: NOW,
    canonicalPath: "/research/workforce-compliance-map",
    tags: ["workforce", "compliance"],
    relatedContentIds: ["venture-keystone"],
  },
];

export const BLUEPRINTS: Blueprint[] = [
  {
    kind: "blueprint",
    id: "blueprint-operations-console",
    slug: "operations-console",
    title: "Operations console blueprint",
    version: "0.1.0",
    maturity: "concept",
    systemDomain: "Operations",
    dependencies: [],
    downloads: [],
    accent: "engineering",
    summary:
      "A reusable pattern for a configurable operations console — modules, data boundaries, and role-based workflow across the operating ventures.",
    visibility: "draft",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: NOW,
    canonicalPath: "/blueprints/operations-console",
    tags: ["operations", "platform"],
    relatedContentIds: ["venture-verity", "venture-veda"],
  },
];

export const KNOWLEDGE: KnowledgeEntry[] = [
  {
    kind: "knowledge",
    id: "knowledge-venture-intake-sop",
    slug: "venture-intake-sop",
    type: "sop",
    title: "Venture intake SOP",
    status: "building",
    audience: "Studio operators",
    body: "Draft scaffolding record — not yet published.",
    summary:
      "The standard operating procedure for taking a new problem through research, framing, and a go / hold decision at the Studio.",
    visibility: "draft",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: NOW,
    canonicalPath: "/knowledge/venture-intake-sop",
    tags: ["process", "intake"],
    relatedContentIds: [],
  },
];

export const PEOPLE: Person[] = [
  {
    kind: "person",
    id: "person-studio-lead",
    slug: "studio-lead",
    name: "Studio Lead",
    role: "Studio lead",
    responsibilities: ["Product direction", "Venture prioritization"],
    timeline: [{ date: NOW, label: "Leading Studio v2 foundation" }],
    workIds: ["venture-keystone", "venture-veda", "venture-verity", "venture-convoke"],
    links: [],
    summary:
      "Accountable for Studio product direction and venture prioritization across the operating ecosystem. Placeholder profile pending consent.",
    visibility: "draft",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: NOW,
    canonicalPath: "/team/studio-lead",
    tags: ["team"],
    relatedContentIds: [],
  },
];

export const PROGRAMS: Program[] = [
  {
    kind: "program",
    id: "program-internship",
    slug: "internship",
    type: "internship",
    name: "Internship",
    cycle: "applications open",
    cycleUpdatedAt: NOW,
    commitment: "Remote, project-based, performance-led.",
    tracks: [
      "AI Content Creation",
      "Web Development",
      "UI/UX & Graphic Design",
      "Digital Brand & Experience",
      "Research & Development",
      "Business Marketing Operations",
    ],
    applicationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSflq3iojscv-9dgWYQe55a3ScQqsNfgEbTqT_TnRRKDON3N2A/viewform?usp=dialog",
    summary:
      "Structured internship tracks into active builds across AI, product, design, brand, research, and marketing operations.",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: NOW,
    canonicalPath: "/intern",
    tags: ["program", "internship"],
    relatedContentIds: [],
  },
  {
    kind: "program",
    id: "program-fellowship",
    slug: "fellowship",
    type: "fellowship",
    name: "Fellowship",
    cycle: "not announced",
    cycleUpdatedAt: NOW,
    commitment: "Cohort-based, mentor-guided.",
    tracks: [],
    summary:
      "A deeper, work-first builder pathway contributing to real ventures. Cohort details are not yet announced.",
    visibility: "draft",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: NOW,
    canonicalPath: "/fellowship",
    tags: ["program", "fellowship"],
    relatedContentIds: [],
  },
];

export const UPDATES: Update[] = [
  {
    id: "update-convoke-validation",
    targetType: "venture",
    targetId: "venture-convoke",
    date: NOW,
    version: "0.1.0",
    summary: "Convoke entered validation as the talent and community layer for the ecosystem.",
    authorId: "person-studio-lead",
  },
];
