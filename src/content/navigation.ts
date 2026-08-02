/**
 * Primary navigation model (PRD §14.1 / spec §4).
 * Four groups: Studio · Ecosystem · Programs · Explore.
 * Labels reveal destination; no hover-only destinations (accessible on mobile).
 */

export interface NavItem {
  label: string;
  href: string;
  blurb: string;
  /** Honest status shown only when accurate. */
  status?: string;
}

export interface NavGroup {
  id: string;
  label: string;
  intro: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "studio",
    label: "Studio",
    intro: "How the Studio thinks, works, and who is behind it.",
    items: [
      { label: "About", href: "/about", blurb: "Story, philosophy, model, and principles." },
      { label: "Venture building", href: "/venture-building", blurb: "The end-to-end method and how to build with us." },
      { label: "Team", href: "/team", blurb: "The operators, designers, and engineers behind the work." },
      { label: "Journal", href: "/journal", blurb: "Studio notes, venture updates, and essays." },
      { label: "Contact", href: "/contact", blurb: "Start a venture or partnership conversation." },
    ],
  },
  {
    id: "ecosystem",
    label: "Ecosystem",
    intro: "The connected system of ventures and shared capability layers.",
    items: [
      { label: "Ventures", href: "/ventures", blurb: "Keystone, VEDA, Verity, Convoke — and how they connect.", status: "4 ventures" },
      { label: "Research", href: "/research", blurb: "Evidence, field notes, and validation reports." },
      { label: "Blueprints", href: "/blueprints", blurb: "Reusable, implementation-grade systems." },
      { label: "Knowledge", href: "/knowledge", blurb: "Playbooks, SOPs, standards, and manuals." },
      { label: "Engineering", href: "/engineering", blurb: "Architecture, platform, standards, and AI stack." },
    ],
  },
  {
    id: "programs",
    label: "Programs",
    intro: "Pathways into real company-building work.",
    items: [
      { label: "Internship", href: "/intern", blurb: "Structured tracks into active builds.", status: "Applications open" },
      { label: "Fellowship", href: "/fellowship", blurb: "A deeper work-first builder pathway." },
      { label: "Academy", href: "/academy", blurb: "Learning pathways and assignments." },
      { label: "Community", href: "/community", blurb: "Events, office hours, and the builder network." },
    ],
  },
  {
    id: "explore",
    label: "Explore",
    intro: "Find a capability, solution, or system.",
    items: [
      { label: "Capabilities", href: "/capabilities", blurb: "Browsable catalogue by discipline and outcome." },
      { label: "Solutions", href: "/solutions", blurb: "Problem-led paths for buyers and partners." },
      { label: "Experiments", href: "/experiments", blurb: "Time-boxed product, brand, and technical tests." },
      { label: "Design system", href: "/design-system", blurb: "Tokens, components, and usage rules." },
    ],
  },
];

/** Footer ecosystem-map + route groups. */
export const FOOTER_GROUPS: { title: string; items: { label: string; href: string }[] }[] = [
  {
    title: "Studio",
    items: [
      { label: "About", href: "/about" },
      { label: "Venture building", href: "/venture-building" },
      { label: "Team", href: "/team" },
      { label: "Journal", href: "/journal" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Ecosystem",
    items: [
      { label: "Ventures", href: "/ventures" },
      { label: "Research", href: "/research" },
      { label: "Blueprints", href: "/blueprints" },
      { label: "Knowledge", href: "/knowledge" },
      { label: "Engineering", href: "/engineering" },
    ],
  },
  {
    title: "Programs",
    items: [
      { label: "Internship", href: "/intern" },
      { label: "Fellowship", href: "/fellowship" },
      { label: "Academy", href: "/academy" },
      { label: "Community", href: "/community" },
    ],
  },
  {
    title: "Explore",
    items: [
      { label: "Capabilities", href: "/capabilities" },
      { label: "Solutions", href: "/solutions" },
      { label: "Experiments", href: "/experiments" },
      { label: "Design system", href: "/design-system" },
    ],
  },
];
