/** Corporate navigation and shared public portfolio routes. */
import { ECOSYSTEM, CORE_ECOSYSTEM } from "./ecosystem";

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
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
] as const;

export const CORE_NAV = CORE_ECOSYSTEM.map(entry => ({ label: entry.name, href: entry.id === "keystone" ? entry.action.href : entry.href, blurb: entry.role }));

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "studio",
    label: "Company",
    intro: "Who we are, where we came from, and who runs it.",
    items: [
      { label: "Venture building", href: "/venture-building", blurb: "Our seven-stage development framework." },
      { label: "Team", href: "/team", blurb: "The Founders' Office and leadership." },
    ],
  },
  {
    id: "execution",
    label: "Execution",
    intro: "What we make, what we build, and proof that we ship it.",
    items: [
      { label: "Partnerships", href: "/partnerships", blurb: "Add a new revenue stream for your existing customers." },
      { label: "Capabilities", href: "/capabilities", blurb: "Brand, design, engineering, growth and automation." },
      { label: "Studio services", href: "/services", blurb: "Scoped design, technology and engineering services." },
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
      { label: "Ecosystem", href: "/ventures" },
      ...PRIMARY_LINKS.filter(item => item.href !== "/about"),
      { label: "Partnerships", href: "/partnerships" },
      { label: "Capabilities", href: "/capabilities" },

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

export const ECOSYSTEM_LINKS = ECOSYSTEM.map(({ id, name, mark, href, action }) => ({ name, mark, href: id === "keystone" ? action.href : href }));

