import { EditorialPage } from "@/components/content/EditorialPage";

export default function Experiments() {
  return (
    <EditorialPage
      title="Experiments · PlotArmour Studio"
      description="Time-boxed PlotArmour Studio experiments — hypothesis, intended learning, status, and outcomes."
      path="/experiments"
      breadcrumbLabel="Experiments"
      kicker="Time-boxed & provisional"
      heading="Short experiments that test a signal."
      intro="Experiments are explicitly time-boxed and provisional. Each states a hypothesis, intended learning, and an end condition. They are how the Studio tests product, brand, and technical signals before committing."
      cta={{ label: "View Battalion concept", href: "/ventures/battalion" }}
      sections={[
        {
          title: "Exploratory initiative",
          columns: 2,
          items: [
            {
              title: "Battalion",
              body: "An exploratory interactive entertainment concept. No public availability or commercial launch is claimed.",
              meta: "Research · Product",
            },
          ],
        },
        {
          title: "How experiments work",
          body: "Every experiment carries a hypothesis, an owner, a start date, the intended learning, a status, and an end condition. When one ends, it keeps a concise outcome and a note on what changed because of it — so a provisional test never masquerades as a finished product.",
        },
      ]}
    />
  );
}
