import { EditorialPage } from "@/components/content/EditorialPage";
import { FELLOWSHIP_TRACKS } from "@/content/studio";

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
      status="Waitlist open"
      cta={{ label: "Join the fellowship waitlist", href: "/fellowship" }}
      sections={[
        {
          title: "Planned track areas",
          columns: 3,
          items: FELLOWSHIP_TRACKS.map((t) => ({ title: t.name, body: t.body })),
        },
        {
          title: "What a track will include",
          body: "Thesis and prerequisites, a sequenced curriculum, live projects, expected artefacts, mentors and office hours, peer expectations, an assessment method, and completion requirements with a verifiable certificate. Tracks open when the Fellowship announces its first cohort — the waitlist is how you hear about it first.",
        },
      ]}
    />
  );
}
