import { EditorialPage } from "@/components/content/EditorialPage";

export default function Community() {
  return (
    <EditorialPage
      title="Community · PlotArmour Studio"
      description="The PlotArmour Studio community — events, office hours, and the wider builder network."
      path="/community"
      breadcrumbLabel="Community"
      kicker="The builder network"
      heading="Where builders meet the Studio."
      intro="Events, office hours, and a network of people building real companies. The community is being set up deliberately — with a code of conduct and moderation — before any public interaction surface opens."
      status="Setting up"
      cta={{ label: "Explore programs", href: "/intern" }}
      sections={[
        {
          title: "What's coming",
          columns: 3,
          items: [
            { title: "Events", body: "Verified sessions with timezone, capacity, and accessibility notes — listed only when scheduled." },
            { title: "Office hours", body: "Time with the Studio team on real building problems." },
            { title: "Builder network", body: "A place for contributors across the ecosystem to connect." },
          ],
        },
        {
          title: "No events scheduled yet",
          body: "There are no public events on the calendar right now. When sessions are scheduled, they'll appear here with full details and an RSVP policy. Any external community space will disclose its own terms and moderation.",
        },
      ]}
    />
  );
}
