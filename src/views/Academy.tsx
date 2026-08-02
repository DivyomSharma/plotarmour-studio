import { EditorialPage } from "@/components/content/EditorialPage";

export default function Academy() {
  return (
    <EditorialPage
      title="Academy · PlotArmour Studio"
      description="The PlotArmour Studio Academy — structured learning pathways, assignments, and progression toward builder work."
      path="/academy"
      breadcrumbLabel="Academy"
      kicker="Learning pathways"
      heading="A path toward builder work, not a resource dump."
      intro="The Academy is a structured learning path with objectives, assignments, and completion states — designed to lead into real contribution, not to accumulate unconnected material."
      status="Not announced"
      cta={{ label: "See open programs", href: "/intern" }}
      sections={[
        {
          title: "How lessons are structured",
          columns: 3,
          items: [
            { title: "Objectives", body: "Every lesson states what you'll be able to do afterward." },
            { title: "Assignment", body: "Applied work with a rubric, not passive reading." },
            { title: "Completion", body: "Progress is based on real completion events, not time on a page." },
          ],
        },
        {
          title: "Current status",
          body: "The Academy is in definition. Learning pathways are not yet published. The internship program is the current route into real work.",
        },
      ]}
    />
  );
}
