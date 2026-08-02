import { EditorialPage } from "@/components/content/EditorialPage";

export default function Solutions() {
  return (
    <EditorialPage
      title="Solutions · PlotArmour Studio"
      description="Problem-led PlotArmour Studio solutions — context, outcomes, included systems, and engagement phases."
      path="/solutions"
      breadcrumbLabel="Solutions"
      kicker="Problem-led paths"
      heading="Start from the problem, not the product."
      intro="Solutions group the Studio's capabilities around a buyer's problem. Each states its ideal context, expected outcome, and the systems involved — without promising dates, prices, or customer results."
      cta={{ label: "Start a conversation", href: "/contact" }}
      sections={[
        {
          title: "Where the Studio helps",
          columns: 2,
          items: [
            { title: "Bring an operation onto one system", body: "For teams running production, field work, or workforce operations across spreadsheets and disconnected tools.", meta: "Operations" },
            { title: "Turn a problem into a venture", body: "For founders and partners with a real operational problem worth building a company around.", meta: "Venture" },
            { title: "Stand up a reliable platform", body: "For organizations that need a dependable, well-instrumented product platform built to operate.", meta: "Platform" },
            { title: "Apply AI where it removes friction", body: "For teams exploring agent workflows and automation with evaluation and governance.", meta: "AI & automation" },
          ],
        },
        {
          title: "How a solution is scoped",
          body: "Each engagement defines context, expected outcome, included systems and capabilities, indicative phases, dependencies, and exclusions before any commitment. Evidence is shared where it exists and approved; nothing is claimed without it.",
        },
      ]}
    />
  );
}
