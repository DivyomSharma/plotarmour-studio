import { EditorialPage } from "@/components/content/EditorialPage";

export default function FellowshipTracks() {
  return (
    <EditorialPage
      title="Fellowship tracks · PlotArmour Studio"
      description="PlotArmour Studio Fellowship tracks — curricula, live projects, mentors, and completion requirements."
      path="/fellowship/tracks"
      breadcrumbLabel="Fellowship tracks"
      kicker="Fellowship"
      heading="Tracks map to real work across the ventures."
      intro="Each track pairs a thesis and prerequisites with live projects, mentors, and clear completion requirements. Tracks are independently indexable and link up to the Fellowship."
      status="Not announced"
      cta={{ label: "Back to fellowship", href: "/fellowship" }}
      sections={[
        {
          title: "Planned track areas",
          columns: 3,
          items: [
            { title: "Product & interface", body: "Design and ship interface systems on a live venture." },
            { title: "Platform engineering", body: "Build and operate reliable product platforms and integrations." },
            { title: "AI & automation", body: "Apply agent workflows and evaluation to real operational problems." },
            { title: "Research & validation", body: "Frame problems, run validation, and produce evidence." },
            { title: "Brand & experience", body: "Shape naming, identity, and brand systems for a venture." },
            { title: "Operations", body: "Design operating systems for workforce, manufacturing, or field work." },
          ],
        },
        {
          title: "What a track will include",
          body: "Thesis and prerequisites, a sequenced curriculum, live projects, expected artefacts, mentors and office hours, peer expectations, an assessment method, and completion requirements with a verifiable certificate. Tracks open when the Fellowship announces its first cohort.",
        },
      ]}
    />
  );
}
