import { EditorialPage } from "@/components/content/EditorialPage";

export default function Services() {
  return (
    <EditorialPage
      title="Services · PlotArmour Studio"
      description="Scoped PlotArmour Studio engagement offerings with audience, deliverables, collaboration model, and boundaries."
      path="/services"
      breadcrumbLabel="Services"
      kicker="Scoped engagements"
      heading="Focused engagements, where we intentionally offer them."
      intro="A service is a scoped collaboration — distinct from building a venture together. The Studio offers services deliberately, with clear deliverables and ownership boundaries, not as a general agency menu."
      cta={{ label: "Start a conversation", href: "/contact" }}
      sections={[
        {
          title: "How a service engagement works",
          columns: 3,
          items: [
            { title: "Scoped, not open-ended", body: "A defined problem, deliverables, and a collaboration model agreed up front." },
            { title: "Clear ownership", body: "Who owns what — code, brand, IP — is explicit before work begins." },
            { title: "Honest cadence", body: "A realistic working rhythm and review points, not a promised delivery date." },
          ],
        },
        {
          title: "Before you enquire",
          body: "A service is the right fit when you need a specific, bounded outcome. If the problem is really about building a company, the venture-building path fits better. Tell us the problem and we'll point you to the right one.",
        },
      ]}
    />
  );
}
