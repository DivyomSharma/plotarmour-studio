import { EditorialPage } from "@/components/content/EditorialPage";

export default function About() {
  return (
    <EditorialPage
      title="About · PlotArmour Studio"
      description="How PlotArmour Studio works — a research-led, systems-first venture-building engine building real operating companies."
      path="/about"
      breadcrumbLabel="About"
      kicker="The Studio"
      heading="A venture-building engine, made legible."
      intro="PlotArmour Studio designs, engineers, and launches category-defining companies through research, systems thinking, and world-class execution. This is the public record of how that work happens."
      cta={{ label: "Explore venture building", href: "/venture-building" }}
      sections={[
        {
          title: "Operating principles",
          columns: 3,
          items: [
            { title: "Research before execution", body: "Every material bet begins with evidence, a problem frame, and market validation." },
            { title: "Systems over services", body: "The output is repeatable infrastructure — operating models, product platforms, and documentation." },
            { title: "Companies, not campaigns", body: "The Studio creates businesses with roadmaps, ownership, and compounding value." },
            { title: "Documentation is product", body: "Blueprints, research, and standards are first-class Studio artefacts." },
            { title: "Operational elegance", body: "Clarity, depth, and reliability matter as much as visual craft." },
            { title: "Legible by default", body: "Founders, partners, candidates, and clients can see how the Studio operates." },
          ],
        },
        {
          title: "The ecosystem",
          body: "The core ecosystem starts with four operating ventures — Keystone, VEDA, Verity, and Convoke — supported by shared capability layers: Research, Design, and Engineering Labs, a Blueprint Library, and a Knowledge Base. Each venture connects to the others as infrastructure or operations, not as unrelated logos.",
        },
        {
          title: "How to engage",
          columns: 2,
          items: [
            { title: "Build a venture with us", body: "Bring an operational problem into the Studio.", meta: "Founders & partners" },
            { title: "Join the build", body: "Find a pathway into real company-building work through our programs.", meta: "Builders" },
          ],
        },
      ]}
    />
  );
}
