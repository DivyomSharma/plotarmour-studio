import type { Capability } from "../types";

/**
 * Capability catalogue (PRD §6). Capabilities are the Studio's stated
 * competencies — an editorial internal vocabulary, publishable as `public`.
 * They make no customer, outcome, or market claims.
 */
const NOW = "2026-08-02";

function cap(
  slug: string,
  name: string,
  discipline: Capability["discipline"],
  maturity: Capability["maturity"],
  accent: Capability["accent"],
  definition: string,
  industries: string[],
  outcomes: string[],
  relatedContentIds: string[] = []
): Capability {
  return {
    kind: "capability",
    id: `capability-${slug}`,
    slug,
    name,
    discipline,
    maturity,
    accent,
    definition,
    industries,
    outcomes,
    summary: definition.length >= 80 ? definition : `${definition} A Studio capability in ${discipline.toLowerCase()}.`,
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: NOW,
    canonicalPath: `/capabilities?discipline=${encodeURIComponent(discipline)}`,
    tags: [discipline.toLowerCase()],
    relatedContentIds,
  };
}

export const CAPABILITIES: Capability[] = [
  cap("market-mapping", "Market mapping & validation", "Research", "established", "research",
    "Structured mapping of a category's actors, obligations, and failure points, paired with validation of the core assumptions before any material bet.",
    ["Workforce", "Manufacturing", "Enterprise"], ["Evidence log", "Validated problem frame", "Go / hold recommendation"],
    ["venture-keystone"]),
  cap("venture-thesis", "Venture thesis & category design", "Strategy", "established", "operations",
    "Turning a validated problem into a venture thesis: category design, operating model, and where the venture wins.",
    ["Cross-industry"], ["Strategy brief", "Operating model", "Success measures"]),
  cap("brand-systems", "Naming, identity & brand systems", "Brand", "developing", "journal",
    "Naming, visual identity, voice, and the brand system that keeps a venture coherent as it scales.",
    ["Consumer", "B2B"], ["Identity system", "Voice & messaging", "Brand guidelines"]),
  cap("product-ux", "Product UX & interface systems", "Design", "established", "journal",
    "Product UX, interface systems, and service design — the smallest system that proves the thesis, built to scale.",
    ["SaaS", "Operations software"], ["Design system", "Key flows", "Testable prototype"]),
  cap("platform-engineering", "Platform engineering & integrations", "Engineering", "established", "engineering",
    "Web and platform engineering, integrations, QA, and observability — building systems that are reliable to operate.",
    ["Enterprise", "Manufacturing"], ["Working system", "Architecture map", "Operational runbooks"],
    ["blueprint-operations-console"]),
  cap("agent-workflows", "Agent workflows & evaluation", "AI & automation", "developing", "ai",
    "Agent workflows, retrieval, evaluation, and process automation with governance — applied where it removes real friction.",
    ["Operations", "Content"], ["Automated workflow", "Evaluation harness", "Governance notes"]),
  cap("operations-systems", "ERP & field operations systems", "Operations", "established", "operations",
    "ERP, manufacturing, workforce, and field-operations systems, with documentation and analytics that keep them running.",
    ["Manufacturing", "Services", "Workforce"], ["Operating system", "Dashboards", "Documentation"],
    ["venture-veda", "venture-verity"]),
  cap("lifecycle-growth", "Lifecycle, community & content systems", "Growth & media", "developing", "experiments",
    "Lifecycle, partnerships, community, and content systems — repeatable growth infrastructure, not one-off campaigns.",
    ["Consumer", "Community"], ["Lifecycle system", "Content engine", "Measurement plan"],
    ["venture-convoke"]),
  cap("cloud-security", "Cloud, security & developer experience", "Infrastructure", "developing", "engineering",
    "Cloud, security, data, and internal tooling — the infrastructure and developer experience the ventures build on.",
    ["Enterprise"], ["Secure baseline", "Internal tooling", "Developer experience"]),
];
