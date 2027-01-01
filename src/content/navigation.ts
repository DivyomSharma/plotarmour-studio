/**
 * Primary navigation model (PRD §14.1 / spec §4).
 * Direct buyer links, with legacy company and programme routes in secondary groups.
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

export const PRIMARY_LINKS = [
  { label: "Keystone", href: "/ventures/keystone" },
  { label: "Technology", href: "/services" },
  { label: "Apparel & Merch", href: "/store" },
  { label: "Launch a Store", href: "/launch-a-store" },
  { label: "Our Work", href: "/work" },
] as const;

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "studio",
    label: "Company",
    intro: "Who we are, where we came from, and who runs it.",
    items: [
      { label: "About", href: "/about", blurb: "Our history, direction and business offerings." },
      { label: "Venture building", href: "/venture-building", blurb: "Our seven-stage development framework." },
      { label: "Team", href: "/team", blurb: "The Founders' Office and leadership." },
    ],
  },
  {
    id: "execution",
    label: "Execution",
    intro: "What we make, what we build, and proof that we ship it.",
    items: [
      { label: "Solutions", href: "/solutions", blurb: "Find a path starting from your business problem." },
      { label: "Partnerships", href: "/partnerships", blurb: "Add a new revenue stream for your existing customers." },
      { label: "Industries", href: "/industries", blurb: "Solutions assembled around your sector." },
      { label: "Capabilities", href: "/capabilities", blurb: "Brand, design, engineering, growth and automation." },
      { label: "Ventures", href: "/ventures", blurb: "The current ecosystem and readiness of each initiative." },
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
      { label: "Privacy", href: "/privacy" },
    ],
  },
  {
    title: "What we do",
    items: [
      ...PRIMARY_LINKS,
      { label: "Solutions", href: "/solutions" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Industries", href: "/industries" },
      { label: "Capabilities", href: "/capabilities" },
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

export const ECOSYSTEM_LINKS = [
  { name: "Keystone", mark: "KS", href: "https://keystone.plotarmour.in/" },
  { name: "Studio", mark: "ST", href: "/services" },
  { name: "Verity", mark: "VR", href: "/ventures/verity" },
  { name: "Relay", mark: "RL", href: "/ventures/relay" },
  { name: "Merch", mark: "ME", href: "/store" },
  { name: "Store", mark: "SO", href: "/launch-a-store" },
  { name: "Convoke", mark: "CV", href: "/ventures/convoke" },
  { name: "Battalion", mark: "BT", href: "/ventures/battalion" },
] as const;
