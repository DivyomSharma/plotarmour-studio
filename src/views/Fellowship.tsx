import { EditorialPage } from "@/components/content/EditorialPage";

export default function Fellowship() {
  return (
    <EditorialPage
      title="Fellowship · PlotArmour Studio"
      description="The PlotArmour Studio Fellowship — a work-first builder pathway where you learn by contributing to real ventures."
      path="/fellowship"
      breadcrumbLabel="Fellowship"
      kicker="Learn. Build. Launch."
      heading="A work-first builder pathway."
      intro="The Fellowship helps aspiring builders gain real experience by contributing to live products inside the Studio. Unlike a course, it emphasizes contribution before instruction — you learn through meaningful work, guided by mentors."
      status="Not announced"
      cta={{ label: "See open programs", href: "/intern" }}
      sections={[
        {
          title: "How it works",
          columns: 3,
          items: [
            { title: "Apply", body: "Share your interest and relevant work; we review fit against active builds.", meta: "01" },
            { title: "Onboard", body: "Selected builders get context, expectations, and a workspace on a real venture.", meta: "02" },
            { title: "Contribute", body: "Work on live assignments with feedback, timelines, and measurable output.", meta: "03" },
            { title: "Learn", body: "Curated resources and mentorship support the work as you go — not before it.", meta: "04" },
            { title: "Graduate", body: "Complete requirements to earn a verifiable record of contribution.", meta: "05" },
          ],
        },
        {
          title: "Principles",
          columns: 2,
          items: [
            { title: "Work before learning", body: "Contribution comes first; instruction supports it." },
            { title: "Contribution over completion", body: "Real output on real products, not isolated coursework." },
            { title: "Workflow over dashboards", body: "The work surface is the product, not a metrics wall." },
            { title: "Documentation before implementation", body: "Decisions are written down before they are built." },
          ],
        },
        {
          title: "Current status",
          body: "The Fellowship is in product definition. Cohorts are not yet announced. The internship program is open now and is the current path into real work — see open programs above.",
        },
      ]}
    />
  );
}
