import { EditorialPage } from "@/components/content/EditorialPage";
import { BuilderPath } from "@/components/fellowship/BuilderPath";
import { FellowshipWaitlist } from "@/components/fellowship/FellowshipWaitlist";
import { FELLOWSHIP_TRACKS } from "@/content/studio";

export default function Fellowship() {
  return (
    <EditorialPage
      title="Fellowship · PlotArmour Studio"
      description="The PlotArmour Studio Fellowship — a work-first builder pathway where you learn by contributing to real ventures. Waitlist open."
      path="/fellowship"
      breadcrumbLabel="Fellowship"
      kicker="Learn. Build. Launch."
      heading="A work-first builder pathway."
      intro="The Fellowship helps aspiring builders gain real experience by contributing to live products inside the Studio. Unlike a course, it emphasizes contribution before instruction — you learn through meaningful work, guided by the operators accountable for it."
      status="Waitlist open"
      heroImage={{ src: "/assets/programs/fellowship.jpg", alt: "PlotArmour Studio Fellowship" }}
      cta={{ label: "Join the waitlist", href: "#waitlist" }}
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
          title: "Track areas",
          body: "Each track pairs a live venture workstream with a mentor and clear completion requirements. Track detail publishes when the first cohort is dated.",
          columns: 3,
          items: FELLOWSHIP_TRACKS.map((t) => ({ title: t.name, body: t.body })),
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
          body: "The Fellowship is in product definition and the first cohort is not dated yet. The waitlist below is the honest version of a deadline: register once, and you hear from us when applications open. Nothing else is required, and no fee is ever charged.",
        },
      ]}
    >
      <BuilderPath />
      <FellowshipWaitlist />
    </EditorialPage>
  );
}
