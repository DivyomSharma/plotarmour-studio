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
    label: "Company",
    intro: "Who we are, where we came from, and who runs it.",
    items: [
      { label: "About", href: "/about", blurb: "From a streetwear store to brands, products and ventures." },
      { label: "Venture building", href: "/venture-building", blurb: "Our seven-stage development framework." },
      { label: "Team", href: "/team", blurb: "The Founders' Office and leadership." },
      { label: "Contact", href: "/contact", blurb: "Merchandise orders, builds and partnerships." },
    ],
  },
  {
    id: "execution",
    label: "Execution",
    intro: "What we make, what we build, and proof that we ship it.",
    items: [
      { label: "Store", href: "/store", blurb: "Streetwear, institutional merchandise and gifting." },
      { label: "Partnerships", href: "/partnerships", blurb: "Add a new revenue stream for your existing customers." },
      { label: "Services", href: "/services", blurb: "Eight departments, from engineering to operations." },
      { label: "Industries", href: "/industries", blurb: "Solutions assembled around your sector." },
      { label: "Capabilities", href: "/capabilities", blurb: "Brand, design, engineering, growth and automation." },
      { label: "Work", href: "/work", blurb: "Client builds, Store programmes and our ventures." },
      { label: "Ventures", href: "/ventures", blurb: "Seven ventures, from research to operating." },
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
    title: "Company",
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
      { label: "Store", href: "/store" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Services", href: "/services" },
      { label: "Industries", href: "/industries" },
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
