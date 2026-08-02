/**
 * Content repository — repository-first (PRD §29.1, open decision §11). Data
 * lives in local typed fixtures today; every read goes through an async
 * accessor so a headless CMS or API can replace the source without touching
 * callers. Dev builds validate every record against its controlled vocabulary.
 */
import {
  assertEntityIntegrity,
  isPublic,
  type AnyEntity,
  type Blueprint,
  type Capability,
  type KnowledgeEntry,
  type Person,
  type Program,
  type ResearchItem,
  type Update,
  type Venture,
} from "./types";
import { VENTURES } from "./data/ventures";
import { CAPABILITIES } from "./data/capabilities";
import { RESEARCH, BLUEPRINTS, KNOWLEDGE, PEOPLE, PROGRAMS, UPDATES } from "./data/fixtures";

const ALL: AnyEntity[] = [
  ...VENTURES,
  ...RESEARCH,
  ...BLUEPRINTS,
  ...KNOWLEDGE,
  ...PEOPLE,
  ...PROGRAMS,
  ...CAPABILITIES,
];

// Fail fast on a bad fixture during development.
if (import.meta.env?.DEV) {
  for (const e of ALL) assertEntityIntegrity(e);
}

/** Simulate an async source so callers already handle loading/error states. */
function resolve<T>(value: T): Promise<T> {
  return Promise.resolve(value);
}

const publicOnly = <T extends { visibility: AnyEntity["visibility"] }>(items: T[]) =>
  items.filter(isPublic);

/* Ventures */
export const listVentures = (opts?: { includeNonPublic?: boolean }) =>
  resolve(opts?.includeNonPublic ? VENTURES : publicOnly(VENTURES));
export const getVenture = (slug: string): Promise<Venture | null> =>
  resolve(VENTURES.find((v) => v.slug === slug) ?? null);

/* Research */
export const listResearch = () => resolve(publicOnly(RESEARCH));
export const getResearch = (slug: string): Promise<ResearchItem | null> =>
  resolve(RESEARCH.find((r) => r.slug === slug) ?? null);

/* Blueprints */
export const listBlueprints = () => resolve(publicOnly(BLUEPRINTS));
export const getBlueprint = (slug: string): Promise<Blueprint | null> =>
  resolve(BLUEPRINTS.find((b) => b.slug === slug) ?? null);

/* Knowledge */
export const listKnowledge = () => resolve(publicOnly(KNOWLEDGE));
export const getKnowledge = (slug: string): Promise<KnowledgeEntry | null> =>
  resolve(KNOWLEDGE.find((k) => k.slug === slug) ?? null);

/* People */
export const listPeople = () => resolve(publicOnly(PEOPLE));
export const getPerson = (slug: string): Promise<Person | null> =>
  resolve(PEOPLE.find((p) => p.slug === slug) ?? null);

/* Capabilities */
export const listCapabilities = () => resolve(publicOnly(CAPABILITIES));
export const getCapability = (slug: string): Promise<Capability | null> =>
  resolve(CAPABILITIES.find((c) => c.slug === slug) ?? null);

/* Programs — return all (cards show honest non-open cycles too). */
export const listPrograms = () => resolve(PROGRAMS);
export const getProgram = (slug: string): Promise<Program | null> =>
  resolve(PROGRAMS.find((p) => p.slug === slug) ?? null);

/* Updates */
export const listUpdatesFor = (targetId: string): Promise<Update[]> =>
  resolve(UPDATES.filter((u) => u.targetId === targetId));

/* Related content — taxonomy-selected, never a random feed (spec §4). */
export const getRelated = (ids: string[]): Promise<AnyEntity[]> =>
  resolve(publicOnly(ALL.filter((e) => ids.includes(e.id))));

/* ------------------------------------------------------------------ */
/* Search — indexes published content only (spec §4). No private leak.  */
/* ------------------------------------------------------------------ */

export interface SearchResult {
  id: string;
  kind: AnyEntity["kind"];
  title: string;
  excerpt: string;
  route: string;
  updatedAt: string;
}

const titleOf = (e: AnyEntity): string => ("name" in e ? e.name : e.title);

export function search(query: string): Promise<SearchResult[]> {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return resolve([]);
  const results = publicOnly(ALL)
    .filter((e) => {
      const hay = `${titleOf(e)} ${e.summary} ${e.tags.join(" ")}`.toLowerCase();
      return hay.includes(q);
    })
    .map<SearchResult>((e) => ({
      id: e.id,
      kind: e.kind,
      title: titleOf(e),
      excerpt: e.summary,
      route: e.canonicalPath,
      updatedAt: e.updatedAt,
    }));
  return resolve(results);
}
