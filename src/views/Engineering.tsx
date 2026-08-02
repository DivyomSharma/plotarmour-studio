import { EditorialPage } from "@/components/content/EditorialPage";

export default function Engineering() {
  return (
    <EditorialPage
      title="Engineering · PlotArmour Studio"
      description="A curated doorway into PlotArmour Studio engineering — architecture, platform, standards, and AI systems."
      path="/engineering"
      breadcrumbLabel="Engineering"
      kicker="How we build software"
      heading="A curated doorway into how the Studio engineers."
      intro="Not internal infrastructure topology — a public overview of the architecture principles, platform decisions, standards, and AI systems the ventures are built on."
      cta={{ label: "View the design system", href: "/design-system" }}
      sections={[
        {
          title: "Principles",
          columns: 3,
          items: [
            { title: "Content before decoration", body: "Content-first loading; never block first render with 3D, video, or analytics." },
            { title: "Accessible by default", body: "WCAG 2.2 AA, keyboard paths, reduced-motion, and visible focus on every surface." },
            { title: "Reusable systems", body: "Content is modeled independently of layout so a record renders across index, detail, and search." },
            { title: "Reliable integrations", body: "External services fail gracefully; a failed embed never blocks primary content." },
            { title: "Server-side authorization", body: "Every protected action is enforced on the server — never UI-only gating." },
            { title: "Measured, not surveilled", body: "Analytics improves the product; it never receives form content, PII, or tokens." },
          ],
        },
        {
          title: "The stack",
          body: "The public platform is built with a component system on design tokens, a content model with controlled vocabularies, route-level code splitting, and technical SEO. AI systems use agent workflows, retrieval, and evaluation applied where they remove real friction — with governance and human ownership.",
        },
      ]}
    />
  );
}
