/** Public, buyer-facing portfolio of the PlotArmour ecosystem.
 * Core capability families are not assertions of separate legal entities or equal product readiness.
 * This registry is available to future visual maps; text and routes remain independently accessible.
 */
export type EcosystemId = "keystone" | "studio" | "verity" | "relay" | "merch" | "store" | "convoke" | "battalion";
export interface EcosystemEntry {
  id: EcosystemId;
  name: string;
  mark: string;
  role: string;
  readiness: string;
  description: string;
  focus: readonly string[];
  href: string;
  action: { label: string; href: string };
  secondary?: { label: string; href: string };
  core: boolean;
  story?: { headline: string; example: string; steps: readonly string[] };
}
export const ECOSYSTEM: readonly EcosystemEntry[] = [
  {
    id: "keystone", name: "Keystone", mark: "KS", role: "Business advisory & managed operations",
    readiness: "Practice development · scoped enquiries",
    description: "For established businesses approaching a generational transition and growing companies facing the limits of their current operating model. Diagnose what needs to change, set priorities and coordinate the right execution capabilities.",
    focus: ["Strategy & transformation", "Organisation & workforce", "Procurement & supply", "Managed operations"],
    href: "/ventures/keystone", action: { label: "Explore Keystone", href: "https://keystone.plotarmour.in/" },
    secondary: { label: "Discuss your business", href: "/contact?type=keystone" }, core: true,
    story: { headline: "Give growth a direction.", example: "An established manufacturer wants the next generation to take on more decisions and increase capacity. Start by understanding its order-to-dispatch flow, ownership, materials and constraints.", steps: ["Direction", "People", "Operations", "Supply"] },
  },
  {
    id: "studio", name: "Studio", mark: "ST", role: "Design, engineering & creative execution",
    readiness: "Operating · project-based",
    description: "From discovery and product design to engineering, brand systems, websites, integrations and implementation. A delivery capability for PlotArmour projects and other businesses.",
    focus: ["Digital products", "Custom software", "Design & creative", "Integrations"],
    href: "/services", action: { label: "Explore Studio", href: "/services" },
    secondary: { label: "Plotter · guided discovery", href: "/plotter" }, core: true,
    story: { headline: "Turn that direction into a workable design.", example: "Map the approved workflow, decide which parts need a new interface or integration, and test the smallest useful build. Plotter can support guided discovery within the Studio.", steps: ["Discover", "Design", "Engineer", "Validate"] },
  },
  {
    id: "verity", name: "Verity", mark: "VR", role: "Business operating systems",
    readiness: "Native platform in development · Labs: scoped demos & implementation",
    description: "Make everyday operations, approvals, production, stock and reporting work the way a business actually operates. The native platform is developing; Verity Labs provides the interim implementation and demonstration path around the same operational goals.",
    focus: ["Operations & ERP", "Role-based workflows", "Quality & production", "Operational visibility"],
    href: "/ventures/verity", action: { label: "See Verity", href: "https://verity.plotarmour.in/" },
    secondary: { label: "Request a workflow demo", href: "https://verity.plotarmour.in/demo/" }, core: true,
    story: { headline: "Make the everyday work visible.", example: "Test one order-to-dispatch or quality workflow in a scoped Labs demo. Keep established accounting or other systems where appropriate, and agree the actual handoffs before wider rollout.", steps: ["Plan", "Execute", "Check", "Reconcile"] },
  },
  {
    id: "relay", name: "Relay", mark: "RL", role: "Commercial workflows & AI-assisted action",
    readiness: "Internal-first development · no public product launch",
    description: "Exploring a system of action for customer acquisition: turn enquiries, qualification, follow-ups and handoffs into structured, accountable commercial workflows. Start with the team’s existing channels rather than promise autonomous selling.",
    focus: ["Enquiries", "Qualification", "Follow-ups", "Commercial handoff"],
    href: "/ventures/relay", action: { label: "Explore Relay", href: "/ventures/relay" },
    secondary: { label: "Discuss workflow automation", href: "/services/automation" }, core: true,
    story: { headline: "Connect enquiries to the next action.", example: "If commercial handover is a bottleneck, explore how enquiry handling and human-owned follow-ups could link to the operating process. This is a development direction, not live autonomous sales.", steps: ["Enquiry", "Qualification", "Follow-up", "Handoff"] },
  },
  {
    id: "merch", name: "Merch", mark: "ME", role: "Physical products & bulk merchandise",
    readiness: "Operating · quote-to-order",
    description: "Custom apparel, branded merchandise, workwear and institutional goods. Specifications, artwork, samples, quantities, production and delivery are agreed before an order is confirmed.",
    focus: ["Bulk apparel", "Corporate gifting", "Workwear", "Custom production"],
    href: "/store", action: { label: "Explore Merch", href: "/store" },
    secondary: { label: "Request a bulk quote", href: "https://merch.plotarmour.in/order" }, core: true,
    story: { headline: "Put the physical needs into the plan.", example: "If the expansion requires workwear, promotional products or branded merchandise, scope those physical requirements separately against agreed samples, quantities and timing.", steps: ["Specify", "Sample", "Approve", "Deliver"] },
  },
  {
    id: "store", name: "Store", mark: "SO", role: "Retail, artist & brand commerce",
    readiness: "Commerce experience · new launches by agreement",
    description: "Consumer storefront experience and managed commerce for brands, artists and communities. A launch can bring storefront design, catalogue, merchandise and fulfilment together once rights, products, pricing and delivery terms are agreed.",
    focus: ["Online stores", "Artist collections", "Community drops", "Fulfilment planning"],
    href: "/launch-a-store", action: { label: "Plan a storefront", href: "/launch-a-store" },
    secondary: { label: "Visit the shopping hub", href: "https://store.plotarmour.in/" }, core: true,
    story: { headline: "Build the next sales channel.", example: "If the business wants to reach buyers directly through a new brand or collection, evaluate a store, catalogue, pricing, rights and fulfilment. This is a separate commercial scope, not a required part of transformation.", steps: ["Assortment", "Storefront", "Orders", "Fulfilment"] },
  },
  {
    id: "convoke", name: "Convoke", mark: "CV", role: "Talent & community infrastructure",
    readiness: "Exploratory", description: "Exploring how opportunities, talent and communities can connect through participation. Not a public marketplace launch.",
    focus: ["Talent", "Community"], href: "/ventures/convoke", action: { label: "Concept brief", href: "/ventures/convoke" }, core: false,
  },
  {
    id: "battalion", name: "Battalion", mark: "BT", role: "Interactive entertainment",
    readiness: "Exploratory", description: "Exploring original interactive entertainment and gameplay. No public availability is implied.",
    focus: ["Interactive IP", "Game concepts"], href: "/ventures/battalion", action: { label: "Concept brief", href: "/ventures/battalion" }, core: false,
  },
];
export const CORE_ECOSYSTEM = ECOSYSTEM.filter(entry => entry.core);
export const EMERGING_ECOSYSTEM = ECOSYSTEM.filter(entry => !entry.core);
export function getEcosystemEntry(id: EcosystemId): EcosystemEntry {
  const entry = ECOSYSTEM.find(item => item.id === id);
  if (!entry) throw new Error("Unknown ecosystem entry: " + id);
  return entry;
}
