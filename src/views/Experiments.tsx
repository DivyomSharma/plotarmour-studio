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
      cta={{ label: "Play Battalion", href: "https://playbattalion.vercel.app/", external: true }}
      sections={[
        {
          title: "Live experiment",
          columns: 2,
          items: [
            {
              title: "Battalion",
              body: "A tactical multiplayer game system built to test repeatable match depth, sharp interfaces, and live iteration. Playable now.",
              meta: "Active · Product",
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
