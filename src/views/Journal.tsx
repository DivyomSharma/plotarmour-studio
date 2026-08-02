import { EditorialPage } from "@/components/content/EditorialPage";

export default function Journal() {
  return (
    <EditorialPage
      title="Journal · PlotArmour Studio"
      description="The PlotArmour Studio journal — studio notes, venture updates, and perspectives on building operating companies."
      path="/journal"
      breadcrumbLabel="Journal"
      kicker="Studio notes"
      heading="Notes from building the Studio in public."
      intro="Dated editorial updates — studio notes, venture updates, and perspectives. A journal entry is not a research paper; claims that need methodology link to the research instead."
      sections={[
        {
          title: "Recent notes",
          columns: 2,
          items: [
            {
              title: "Making the operating system legible",
              body: "Why the Studio site is built as a public operating record rather than an agency portfolio — and what that changes about how work is documented.",
              meta: "Studio note · Aug 2026",
            },
            {
              title: "Four ventures, one pipeline",
              body: "How Keystone, VEDA, Verity, and Convoke move through the same venture-building stages, and why honest status beats a polished logo wall.",
              meta: "Venture update · Aug 2026",
            },
            {
              title: "Documentation is product",
              body: "The case for treating research, blueprints, and knowledge as first-class artefacts that compound over time.",
              meta: "Perspective · Aug 2026",
            },
          ],
        },
      ]}
    />
  );
}
