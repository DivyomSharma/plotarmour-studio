import { EditorialPage } from "@/components/content/EditorialPage";
import { Blueprints } from "@/components/work/Blueprints";

export default function Solutions() {
  return (
    <EditorialPage title="Solutions · PlotArmour" description="Find the relevant advisory, technology or commerce path from your business problem." path="/solutions" breadcrumbLabel="Solutions" kicker="Problem-led paths"
      heading="Start from the problem, not the product."
      intro="Whether you are taking over an established business, scaling your operations or opening a new sales channel, begin with the bottleneck and constraints. We scope the work rather than assume one product fits everyone."
      cta={{label:"Discuss your business",href:"/contact"}}
      sections={[
        {title:"Choose your starting point",columns:2,items:[
          {title:"Modernise an established business",body:"Business diagnostics, process and transition planning, workforce and procurement scope.",meta:"Keystone · developing practice",href:"/ventures/keystone"},
          {title:"Connect everyday operations",body:"Start with a real workflow and a scoped demo or implementation. Native Verity is developing; Labs is the interim route.",meta:"Verity",href:"/ventures/verity"},
          {title:"Build new digital sales channels",body:"Websites, portals and custom software designed for the customer and staff journey.",meta:"Studio",href:"/services"},
          {title:"Reduce manual enquiry handling",body:"Explore workflow automation and integrations with human oversight. Relay remains an internal-first concept.",meta:"Automation",href:"/services/automation"},
          {title:"Order branded apparel or merchandise",body:"Scope garments, decoration, quantities, approvals and delivery before confirming a quote.",meta:"Merch",href:"/store"},
          {title:"Launch a brand or artist storefront",body:"Discuss the assortment, rights, pricing, stock or made-to-order capacity and fulfilment.",meta:"Store",href:"/launch-a-store"},
          {title:"Deliver services through your brand",body:"Discuss scoped white-label engineering, production or commerce partnerships.",meta:"Partnerships",href:"/partnerships"},
        ]},
        {title:"How a solution is scoped",body:"Agree the expected outcome, included work, dependencies, milestones, commercial terms and exclusions before a commitment. Example scopes below are illustrative, not previous client projects."},
      ]}>
      <Blueprints />
    </EditorialPage>
  );
}
