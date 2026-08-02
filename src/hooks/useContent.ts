/**
 * TanStack Query hooks over the content repository. Every content read goes
 * through these so index/detail/search surfaces get consistent loading, empty,
 * and error semantics for free — and swapping the repository for a real backend
 * requires no change here.
 */
import { useQuery } from "@tanstack/react-query";
import * as repo from "@/content/repository";

export const contentKeys = {
  ventures: ["ventures"] as const,
  venture: (slug: string) => ["venture", slug] as const,
  research: ["research"] as const,
  researchItem: (slug: string) => ["research", slug] as const,
  blueprints: ["blueprints"] as const,
  blueprint: (slug: string) => ["blueprint", slug] as const,
  knowledge: ["knowledge"] as const,
  knowledgeItem: (slug: string) => ["knowledge", slug] as const,
  people: ["people"] as const,
  person: (slug: string) => ["person", slug] as const,
  programs: ["programs"] as const,
  program: (slug: string) => ["program", slug] as const,
  capabilities: ["capabilities"] as const,
  updates: (targetId: string) => ["updates", targetId] as const,
  related: (ids: string[]) => ["related", ...ids] as const,
  search: (q: string) => ["search", q] as const,
};

export const useVentures = () =>
  useQuery({ queryKey: contentKeys.ventures, queryFn: () => repo.listVentures() });
export const useVenture = (slug: string) =>
  useQuery({ queryKey: contentKeys.venture(slug), queryFn: () => repo.getVenture(slug), enabled: !!slug });

export const useResearch = () =>
  useQuery({ queryKey: contentKeys.research, queryFn: () => repo.listResearch() });
export const useResearchItem = (slug: string) =>
  useQuery({ queryKey: contentKeys.researchItem(slug), queryFn: () => repo.getResearch(slug), enabled: !!slug });

export const useBlueprints = () =>
  useQuery({ queryKey: contentKeys.blueprints, queryFn: () => repo.listBlueprints() });
export const useBlueprint = (slug: string) =>
  useQuery({ queryKey: contentKeys.blueprint(slug), queryFn: () => repo.getBlueprint(slug), enabled: !!slug });

export const useKnowledge = () =>
  useQuery({ queryKey: contentKeys.knowledge, queryFn: () => repo.listKnowledge() });
export const useKnowledgeItem = (slug: string) =>
  useQuery({ queryKey: contentKeys.knowledgeItem(slug), queryFn: () => repo.getKnowledge(slug), enabled: !!slug });

export const usePeople = () =>
  useQuery({ queryKey: contentKeys.people, queryFn: () => repo.listPeople() });
export const usePerson = (slug: string) =>
  useQuery({ queryKey: contentKeys.person(slug), queryFn: () => repo.getPerson(slug), enabled: !!slug });

export const usePrograms = () =>
  useQuery({ queryKey: contentKeys.programs, queryFn: () => repo.listPrograms() });
export const useProgram = (slug: string) =>
  useQuery({ queryKey: contentKeys.program(slug), queryFn: () => repo.getProgram(slug), enabled: !!slug });

export const useCapabilities = () =>
  useQuery({ queryKey: contentKeys.capabilities, queryFn: () => repo.listCapabilities() });

export const useUpdatesFor = (targetId: string) =>
  useQuery({ queryKey: contentKeys.updates(targetId), queryFn: () => repo.listUpdatesFor(targetId), enabled: !!targetId });

export const useRelated = (ids: string[]) =>
  useQuery({ queryKey: contentKeys.related(ids), queryFn: () => repo.getRelated(ids), enabled: ids.length > 0 });

export const useSearch = (query: string) =>
  useQuery({ queryKey: contentKeys.search(query), queryFn: () => repo.search(query), enabled: query.trim().length >= 2 });
