import type { Person, Program, Update } from "../types";

/**
 * Scaffolding fixtures for the non-venture entities. These are `draft` — they
 * exercise the data layer (index/detail/search/metadata) but never render on
 * public surfaces (isPublic() excludes them), so no fabricated people or claims
 * are published (PRD §2, §13.2). The internship program is the exception: it is
 * real and `public`.
 */
const NOW = "2026-08-02";

export const PEOPLE: Person[] = [
  {
    kind: "person",
    id: "person-studio-lead",
    slug: "studio-lead",
    name: "Studio Lead",
    role: "Studio lead",
    responsibilities: ["Product direction", "Venture prioritization"],
    timeline: [{ date: NOW, label: "Leading Studio v2 foundation" }],
    workIds: ["venture-convoke", "venture-keystone", "venture-verity", "venture-candor", "venture-battalion"],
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
    cycle: "waitlist",
    cycleUpdatedAt: "2026-08-13",
    commitment: "Cohort-based, mentor-guided.",
    tracks: [
      "Product & interface",
      "Platform engineering",
      "AI & automation",
      "Research & validation",
      "Brand & experience",
      "Operations",
    ],
    summary:
      "A deeper, work-first builder pathway contributing to real ventures. The first cohort is not dated yet — the waitlist is open.",
    visibility: "draft",
    ownerId: "person-studio-lead",
    createdAt: NOW,
    updatedAt: "2026-08-13",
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
