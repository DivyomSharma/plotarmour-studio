/**
 * PlotArmour Studio content model (spec §5 / PRD §7, §34).
 *
 * Content is modeled independently of layout: an entity must be reusable across
 * index, detail, search, sitemap, related-content, and metadata views without a
 * new template. Statuses come from controlled vocabularies — invalid values are
 * rejected by the type system (and at runtime via the guards below).
 */

/* ------------------------------------------------------------------ */
/* Controlled vocabularies                                             */
/* ------------------------------------------------------------------ */

export const VISIBILITIES = [
  "public",
  "unlisted",
  "authenticated",
  "restricted",
  "draft",
  "archived",
] as const;
export type Visibility = (typeof VISIBILITIES)[number];

export const VENTURE_STAGES = [
  "idea",
  "research",
  "validation",
  "build",
  "launch",
  "scale",
  "paused",
  "archived",
] as const;
export type VentureStage = (typeof VENTURE_STAGES)[number];

/** Lifecycle status shared by ventures and operating content (PRD §7). */
export const LIFECYCLE_STATUSES = [
  "research",
  "validation",
  "building",
  "live",
  "scaling",
  "paused",
  "archived",
] as const;
export type LifecycleStatus = (typeof LIFECYCLE_STATUSES)[number];

export const BLUEPRINT_MATURITIES = [
  "concept",
  "experimental",
  "validated",
  "maintained",
  "superseded",
  "archived",
] as const;
export type BlueprintMaturity = (typeof BLUEPRINT_MATURITIES)[number];

export const KNOWLEDGE_TYPES = [
  "playbook",
  "sop",
  "guide",
  "template",
  "policy",
  "standard",
  "operating-manual",
] as const;
export type KnowledgeType = (typeof KNOWLEDGE_TYPES)[number];

export const RESEARCH_TYPES = [
  "research-paper",
  "field-note",
  "market-map",
  "validation-report",
  "dataset-note",
] as const;
export type ResearchType = (typeof RESEARCH_TYPES)[number];

export const PROGRAM_TYPES = ["internship", "fellowship", "academy", "community"] as const;
export type ProgramType = (typeof PROGRAM_TYPES)[number];

export const PROGRAM_CYCLES = [
  "not announced",
  "applications open",
  "review in progress",
  "cohort active",
  "closed",
  "waitlist",
] as const;
export type ProgramCycle = (typeof PROGRAM_CYCLES)[number];

/** Every significant claim carries a source class (PRD §24.3). */
export const SOURCE_CLASSES = [
  "first-party",
  "external",
  "customer-approved",
  "hypothesis",
  "editorial",
] as const;
export type SourceClass = (typeof SOURCE_CLASSES)[number];

/** Capability disciplines (PRD §6). */
export const DISCIPLINES = [
  "Research",
  "Strategy",
  "Brand",
  "Design",
  "Engineering",
  "AI & automation",
  "Operations",
  "Growth & media",
  "Infrastructure",
] as const;
export type Discipline = (typeof DISCIPLINES)[number];

export const CAPABILITY_MATURITIES = ["emerging", "developing", "established"] as const;
export type CapabilityMaturity = (typeof CAPABILITY_MATURITIES)[number];

/** Semantic accent tokens — meaning, never decoration (PRD §3). */
export const SEMANTIC_ACCENTS = [
  "research",
  "engineering",
  "ai",
  "experiments",
  "journal",
  "operations",
] as const;
export type SemanticAccent = (typeof SEMANTIC_ACCENTS)[number];

/* ------------------------------------------------------------------ */
/* Universal fields (all publishable entities, PRD §34.1)              */
/* ------------------------------------------------------------------ */

export interface Entity {
  id: string;
  slug: string;
  /** 80–240 chars, independently understandable. */
  summary: string;
  visibility: Visibility;
  /** Active internal owner id, never a generic team label. */
  ownerId: string;
  /** ISO 8601. */
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  archivedAt?: string;
  seoTitle?: string; // 20–60 chars
  seoDescription?: string; // 120–160 chars
  canonicalPath: string;
  tags: string[];
  relatedContentIds: string[];
}

/* ------------------------------------------------------------------ */
/* Entities                                                            */
/* ------------------------------------------------------------------ */

export interface Venture extends Entity {
  kind: "venture";
  name: string;
  mark: string;
  domain: string;
  stage: VentureStage;
  status: LifecycleStatus;
  /** Mandatory for paused/archived stages. */
  statusNote?: string;
  /** One-sentence positioning. */
  thesis: string;
  problemStatement: string;
  systemRole: string;
  focus: string[];
  /**
   * The method stage this venture is actively working, by index (1–7). Distinct
   * from `stage`, which is the coarse public lifecycle label: a venture can sit
   * in `build` while its current phase is Engineering or Validation.
   */
  currentPhase: number;
  /**
   * Venture-specific technology, once it is public. Left empty until then — the
   * detail page falls back to the Studio platform standard rather than claiming
   * a stack a venture has not published.
   */
  stack?: string[];
  accent: SemanticAccent;
  /** HTTPS, labelled external. Present only when a product property exists. */
  externalUrl?: string;
  availability: "available" | "in-development" | "researching" | "invite-only";
}

export const JOURNAL_TYPES = [
  "studio-note",
  "venture-update",
  "perspective",
  "release-note",
] as const;
export type JournalType = (typeof JOURNAL_TYPES)[number];

export interface JournalPost extends Entity {
  kind: "journal";
  title: string;
  type: JournalType;
  /** Public byline. Accountability still sits with `ownerId`. */
  byline: string;
  /** Required here — an undated journal entry is not publishable. */
  publishedAt: string;
  readingMinutes: number;
  /** Optional buyer-focused action; existing editorial posts keep the programmes link. */
  ctaPath?: string;
  ctaLabel?: string;
  /** Markdown subset — see components/content/Markdown.tsx. */
  body: string;
  accent: SemanticAccent;
}

export interface Author {
  id: string;
  name: string;
}

export interface Reference {
  citation: string;
  url?: string;
  sourceType: SourceClass;
}

export interface ResearchItem extends Entity {
  kind: "research";
  type: ResearchType;
  title: string;
  abstract: string;
  authors: Author[];
  reviewerId?: string;
  category: string;
  version: string; // semver
  status: "draft" | "in-review" | "published" | "superseded" | "archived";
  references: Reference[];
  readingMinutes?: number;
  body: string;
}

export interface DownloadAsset {
  label: string;
  fileType: string;
  sizeLabel: string;
  version: string;
  access: "public" | "authenticated" | "restricted";
  href?: string;
}

export interface Blueprint extends Entity {
  kind: "blueprint";
  title: string;
  version: string;
  maturity: BlueprintMaturity;
  systemDomain: string;
  dependencies: string[];
  downloads: DownloadAsset[];
  accent: SemanticAccent;
}

export interface KnowledgeEntry extends Entity {
  kind: "knowledge";
  type: KnowledgeType;
  title: string;
  status: LifecycleStatus | "published";
  audience: string;
  reviewDate?: string;
  body: string;
}

export interface Person extends Entity {
  kind: "person";
  name: string;
  role: string;
  responsibilities: string[];
  timeline: { date: string; label: string }[];
  workIds: string[];
  /** Only permitted connection paths — never private email/phone by default. */
  links: { label: string; href: string }[];
}

export interface Program extends Entity {
  kind: "program";
  type: ProgramType;
  name: string;
  cycle: ProgramCycle;
  /** Visible timestamp for the cycle state. */
  cycleUpdatedAt: string;
  commitment: string;
  tracks: string[];
  applicationUrl?: string;
}

export type UpdateTarget = "venture" | "research" | "blueprint" | "knowledge";

export interface Update {
  id: string;
  targetType: UpdateTarget;
  targetId: string;
  date: string;
  version: string;
  summary: string;
  authorId: string;
}

export interface Capability extends Entity {
  kind: "capability";
  name: string;
  discipline: Discipline;
  definition: string;
  industries: string[];
  outcomes: string[];
  maturity: CapabilityMaturity;
  accent: SemanticAccent;
}

export type AnyEntity =
  | Venture
  | ResearchItem
  | Blueprint
  | KnowledgeEntry
  | Person
  | Program
  | Capability
  | JournalPost;

/* ------------------------------------------------------------------ */
/* Runtime guards / validation                                         */
/* ------------------------------------------------------------------ */

export const isPublic = (e: { visibility: Visibility }): boolean =>
  e.visibility === "public" || e.visibility === "unlisted";

export const isArchived = (e: { visibility: Visibility; archivedAt?: string }): boolean =>
  e.visibility === "archived" || Boolean(e.archivedAt);

/** True when a value belongs to a controlled vocabulary. */
export function inVocabulary<T extends readonly string[]>(
  vocab: T,
  value: string
): value is T[number] {
  return (vocab as readonly string[]).includes(value);
}

/**
 * Dev-time integrity check for a content record. Throws on an out-of-vocabulary
 * status/visibility or a malformed summary — catches bad fixtures before they
 * ship. Called by the data layer in development.
 */
export function assertEntityIntegrity(e: AnyEntity): void {
  if (!inVocabulary(VISIBILITIES, e.visibility)) {
    throw new Error(`[content] ${e.id}: invalid visibility "${e.visibility}"`);
  }
  if (e.summary.length < 40 || e.summary.length > 240) {
    throw new Error(`[content] ${e.id}: summary must be 40–240 chars (got ${e.summary.length})`);
  }
  switch (e.kind) {
    case "venture":
      if (!inVocabulary(VENTURE_STAGES, e.stage))
        throw new Error(`[content] ${e.id}: invalid venture stage "${e.stage}"`);
      if ((e.stage === "paused" || e.stage === "archived") && !e.statusNote)
        throw new Error(`[content] ${e.id}: statusNote required for ${e.stage}`);
      if (!Number.isInteger(e.currentPhase) || e.currentPhase < 1 || e.currentPhase > 7)
        throw new Error(`[content] ${e.id}: currentPhase must be an integer 1–7`);
      break;
    case "blueprint":
      if (!inVocabulary(BLUEPRINT_MATURITIES, e.maturity))
        throw new Error(`[content] ${e.id}: invalid blueprint maturity "${e.maturity}"`);
      break;
    case "knowledge":
      if (!inVocabulary(KNOWLEDGE_TYPES, e.type))
        throw new Error(`[content] ${e.id}: invalid knowledge type "${e.type}"`);
      break;
    case "program":
      if (!inVocabulary(PROGRAM_CYCLES, e.cycle))
        throw new Error(`[content] ${e.id}: invalid program cycle "${e.cycle}"`);
      break;
    case "research":
      if (!inVocabulary(RESEARCH_TYPES, e.type))
        throw new Error(`[content] ${e.id}: invalid research type "${e.type}"`);
      break;
    case "journal":
      if (!inVocabulary(JOURNAL_TYPES, e.type))
        throw new Error(`[content] ${e.id}: invalid journal type "${e.type}"`);
      if (!e.publishedAt)
        throw new Error(`[content] ${e.id}: journal posts require a publishedAt date`);
      break;
    case "capability":
      if (!inVocabulary(DISCIPLINES, e.discipline))
        throw new Error(`[content] ${e.id}: invalid discipline "${e.discipline}"`);
      if (!inVocabulary(CAPABILITY_MATURITIES, e.maturity))
        throw new Error(`[content] ${e.id}: invalid capability maturity "${e.maturity}"`);
      break;
  }
}
