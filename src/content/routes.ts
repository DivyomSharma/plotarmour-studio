/**
 * Owned placeholder routes for the full public IA (PRD §4 / spec §4).
 * Every route has a purpose and a primary action — none ships blank or as a
 * generic 404. These are honest "in development" surfaces until built out.
 */
export interface ScaffoldRoute {
  path: string;
  title: string;
  purpose: string;
  description: string; // 120–160 chars, SEO
  cta?: { label: string; href: string; external?: boolean };
  parent?: { label: string; href: string };
}

export const SCAFFOLD_ROUTES: ScaffoldRoute[] = [
  {
    path: "/about",
    title: "About · PlotArmour Studio",
    purpose: "The Studio's story, philosophy, operating model, and principles.",
    description: "How PlotArmour Studio thinks and works — a research-led, systems-first venture-building engine building real operating companies.",
    cta: { label: "Explore venture building", href: "/venture-building" },
  },
  {
    path: "/venture-building",
    title: "Venture building · PlotArmour Studio",
    purpose: "The end-to-end venture method and how to build with the Studio.",
    description: "The seven-stage venture-building method, engagement paths, and what an early conversation with PlotArmour Studio commits to.",
    cta: { label: "Start a conversation", href: "/contact" },
  },
  {
    path: "/ventures",
    title: "Ventures · PlotArmour Studio",
    purpose: "The venture index — Convoke, Keystone, Verity, Candor, Battalion — with domain and stage.",
    description: "The connected index of PlotArmour Studio operating ventures with domain, stage, and status filters.",
    cta: { label: "Back to home", href: "/" },
  },
  {
    path: "/ventures/:slug",
    title: "Venture · PlotArmour Studio",
    purpose: "Venture profile: problem, research, roadmap, architecture, and updates.",
    description: "A PlotArmour Studio venture profile — problem, research, roadmap, architecture, and dated updates.",
    parent: { label: "Ventures", href: "/ventures" },
  },
  {
    path: "/engineering",
    title: "Engineering · PlotArmour Studio",
    purpose: "Architecture, platform decisions, standards, and AI stack.",
    description: "How PlotArmour Studio engineers software — the products we build, frontend and systems capability, our engineering method, and the standards every surface is held to.",
    cta: { label: "View the design system", href: "/design-system" },
  },
  {
    path: "/design-system",
    title: "Design system · PlotArmour Studio",
    purpose: "Tokens, components, accessibility rules, and usage guidance.",
    description: "The PlotArmour Studio design system — foundation tokens, components, accessibility rules, and usage guidance.",
    cta: { label: "Back to home", href: "/" },
  },
  {
    path: "/capabilities",
    title: "Capabilities · PlotArmour Studio",
    purpose: "A browsable catalogue of Studio capabilities by discipline and outcome.",
    description: "The PlotArmour Studio capability catalogue, filterable by discipline, industry, maturity, and outcome.",
    cta: { label: "Explore solutions", href: "/solutions" },
  },
  {
    path: "/solutions",
    title: "Solutions · PlotArmour Studio",
    purpose: "Problem-led paths for buyers and partners.",
    description: "Problem-led PlotArmour Studio solutions — context, outcomes, included systems, and engagement phases.",
    cta: { label: "Start a conversation", href: "/contact" },
  },
  {
    path: "/services",
    title: "Services · PlotArmour Studio",
    purpose: "Scoped engagement offerings, where intentionally offered.",
    description: "Scoped PlotArmour Studio engagement offerings with audience, deliverables, collaboration model, and boundaries.",
    cta: { label: "Start a conversation", href: "/contact" },
  },
  {
    path: "/experiments",
    title: "Experiments · PlotArmour Studio",
    purpose: "Time-boxed product, brand, and technical experiments.",
    description: "Time-boxed PlotArmour Studio experiments — hypothesis, intended learning, status, and outcomes.",
    cta: { label: "Back to home", href: "/" },
  },
  {
    path: "/journal",
    title: "Journal · PlotArmour Studio",
    purpose: "Studio notes, venture updates, and essays.",
    description: "The PlotArmour Studio journal — studio notes, venture updates, research perspectives, and release notes.",
    cta: { label: "Back to home", href: "/" },
  },
  {
    path: "/team/:member",
    title: "Profile · PlotArmour Studio",
    purpose: "A person's work, timeline, research, and responsibilities.",
    description: "A PlotArmour Studio team profile — responsibilities, project timeline, authored work, and areas of practice.",
    parent: { label: "Team", href: "/team" },
  },
  {
    path: "/fellowship",
    title: "Fellowship · PlotArmour Studio",
    purpose: "The fellowship overview and admissions.",
    description: "The PlotArmour Studio Fellowship — a deeper, work-first builder pathway contributing to real ventures.",
    cta: { label: "See open programs", href: "/intern" },
  },
  {
    path: "/fellowship/tracks",
    title: "Fellowship tracks · PlotArmour Studio",
    purpose: "Track curricula, projects, and mentors.",
    description: "PlotArmour Studio Fellowship tracks — curricula, live projects, mentors, and completion requirements.",
    parent: { label: "Fellowship", href: "/fellowship" },
  },
  {
    path: "/work",
    title: "Work · PlotArmour Studio",
    purpose: "Explore selected client builds and built ventures.",
    description: "Selected portfolio work and built ventures of PlotArmour Studio — design, engineering, growth, and AI automation.",
    cta: { label: "Start a project", href: "/contact" },
  },
  {
    path: "/work/pro1st",
    title: "PRO1ST Case Study · PlotArmour Studio",
    purpose: "Physical-digital brand design, custom E-commerce, and Web3 verification.",
    description: "PlotArmour Studio's case study for PRO1ST: brand redesign, custom headless Shopify engine, and physical verification tag scanner.",
    parent: { label: "Work", href: "/work" },
  },
  {
    path: "/work/veda",
    title: "VEDA Case Study · PlotArmour Studio",
    purpose: "A factory quality and operations platform built for an automotive manufacturer.",
    description: "PlotArmour Studio's case study for VEDA: a mobile-first factory quality and operations PWA built for Carxen, replacing paper QC for an automotive seat-cover manufacturer.",
    parent: { label: "Work", href: "/work" },
  },
];
