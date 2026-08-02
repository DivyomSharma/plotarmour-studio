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
    cta: { label: "Start a conversation", href: "https://wa.me/8744069597", external: true },
  },
  {
    path: "/ventures",
    title: "Ventures · PlotArmour Studio",
    purpose: "The venture index — Keystone, VEDA, Verity, Convoke — with domain and stage.",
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
    path: "/research",
    title: "Research · PlotArmour Studio",
    purpose: "Evidence, field notes, market maps, and validation reports.",
    description: "PlotArmour Studio research — evidence-backed papers, field notes, and validation reports with named owners and sources.",
    cta: { label: "Back to home", href: "/" },
  },
  {
    path: "/research/:slug",
    title: "Research paper · PlotArmour Studio",
    purpose: "A reading-mode research paper with references and version history.",
    description: "A PlotArmour Studio research paper with abstract, method, findings, references, and version history.",
    parent: { label: "Research", href: "/research" },
  },
  {
    path: "/blueprints",
    title: "Blueprints · PlotArmour Studio",
    purpose: "Reusable, implementation-grade systems and templates.",
    description: "The PlotArmour Studio blueprint library — reusable, implementation-grade systems with architecture, flows, and downloads.",
    cta: { label: "Back to home", href: "/" },
  },
  {
    path: "/blueprints/:slug",
    title: "Blueprint · PlotArmour Studio",
    purpose: "Blueprint architecture, flows, dependencies, and downloads.",
    description: "A PlotArmour Studio blueprint — architecture, primary flows, dependencies, and versioned downloads.",
    parent: { label: "Blueprints", href: "/blueprints" },
  },
  {
    path: "/knowledge",
    title: "Knowledge · PlotArmour Studio",
    purpose: "Playbooks, SOPs, guides, standards, and operating manuals.",
    description: "The PlotArmour Studio knowledge base — playbooks, SOPs, standards, and operating manuals organized by task.",
    cta: { label: "Back to home", href: "/" },
  },
  {
    path: "/engineering",
    title: "Engineering · PlotArmour Studio",
    purpose: "Architecture, platform decisions, standards, and AI stack.",
    description: "A curated doorway into PlotArmour Studio engineering — architecture, platform, standards, and AI systems.",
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
    cta: { label: "Start a conversation", href: "https://wa.me/8744069597", external: true },
  },
  {
    path: "/services",
    title: "Services · PlotArmour Studio",
    purpose: "Scoped engagement offerings, where intentionally offered.",
    description: "Scoped PlotArmour Studio engagement offerings with audience, deliverables, collaboration model, and boundaries.",
    cta: { label: "Start a conversation", href: "https://wa.me/8744069597", external: true },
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
    path: "/academy",
    title: "Academy · PlotArmour Studio",
    purpose: "Learning pathways, resources, and assignments.",
    description: "The PlotArmour Studio Academy — structured learning pathways, assignments, and progression toward builder work.",
    cta: { label: "See open programs", href: "/intern" },
  },
  {
    path: "/community",
    title: "Community · PlotArmour Studio",
    purpose: "Events, office hours, and the builder network.",
    description: "The PlotArmour Studio community — events, office hours, and the wider builder network.",
    cta: { label: "Back to home", href: "/" },
  },
];
