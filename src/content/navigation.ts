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
    intro: "Who we are, how we think, and our operational philosophy.",
    items: [
      { label: "About", href: "/about", blurb: "Our story, model, and ecosystem principles." },
      { label: "Venture building", href: "/venture-building", blurb: "Our seven-stage development framework." },
      { label: "Team", href: "/team", blurb: "Meet the engineers, designers, and builders." },
      { label: "Contact", href: "/contact", blurb: "Start a venture or client project kickoff." },
    ],
  },
  {
    id: "execution",
    label: "Execution",
    intro: "What we build, what we offer, and proof that we can ship it.",
    items: [
      { label: "Capabilities", href: "/capabilities", blurb: "Brand, Design, Engineering, Growth, and Intelligence." },
      { label: "Work", href: "/work", blurb: "Selected client case studies and built ventures." },
      { label: "Ventures", href: "/ventures", blurb: "Convoke, Keystone, Verity, Candor, and Battalion." },
    ],
  },
  {
    id: "programs",
    label: "Programs",
    intro: "Pathways for joining active product builds.",
    items: [
      { label: "Internship", href: "/intern", blurb: "Structured tracks into active ecosystem teams.", status: "Applications open" },
      { label: "Fellowship", href: "/fellowship", blurb: "A deeper, work-first builder cohort.", status: "Waitlist" },
    ],
  },
  {
    id: "research",
    label: "Research",
    intro: "Technical explorations, experiments, and assets.",
    items: [
      { label: "Engineering", href: "/engineering", blurb: "Platform choices, standards, and our AI stack." },
      { label: "Design system", href: "/design-system", blurb: "Visual guidelines, token files, and components." },
      { label: "Experiments", href: "/experiments", blurb: "Time-boxed technical and brand prototypes." },
      { label: "Journal", href: "/journal", blurb: "Ecosystem updates, essays, and release notes." },
    ],
  },
];

/** Footer ecosystem-map + route groups. */
export const FOOTER_GROUPS: { title: string; items: { label: string; href: string }[] }[] = [
  {
    title: "Studio",
    items: [
      { label: "About", href: "/about" },
      { label: "Process", href: "/venture-building" },
      { label: "Team", href: "/team" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Execution",
    items: [
      { label: "Capabilities", href: "/capabilities" },
      { label: "Work", href: "/work" },
      { label: "Ventures", href: "/ventures" },
    ],
  },
  {
    title: "Programs",
    items: [
      { label: "Internship", href: "/intern" },
      { label: "Fellowship", href: "/fellowship" },
      { label: "Tracks", href: "/fellowship/tracks" },
    ],
  },
  {
    title: "Research",
    items: [
      { label: "Engineering", href: "/engineering" },
      { label: "Design system", href: "/design-system" },
      { label: "Experiments", href: "/experiments" },
      { label: "Journal", href: "/journal" },
    ],
  },
];
