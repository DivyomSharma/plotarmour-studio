import { SiteHeader } from "./site/SiteHeader";
import { Footer } from "./Footer";
import { StudioLoader } from "./home/StudioLoader";
import { HomeHero } from "./home/HomeHero";
import { OriginTimeline } from "./home/OriginTimeline";
import { ScaleStatement } from "./home/ScaleStatement";
import { ExecutionArms } from "./home/ExecutionArms";
import { VentureUniverse } from "./home/VentureUniverse";
import { SelectedWorkHome } from "./home/SelectedWorkHome";
import { FoundersOfficeHome } from "./home/FoundersOfficeHome";
import { BeliefLedger } from "./home/BeliefLedger";
import { ProgramsContact } from "./home/ProgramsContact";

/** One continuous story: origin, scale, the two arms, the ventures, the work, the people, the beliefs, the next step. */
export function StudioHomepage() {
  return (
    <div className="min-h-screen bg-surface-0 text-ink">
      <StudioLoader />
      <SiteHeader />
      <main id="main">
        <HomeHero />
        <OriginTimeline />
        <ScaleStatement />
        <ExecutionArms />
        <VentureUniverse />
        <SelectedWorkHome />
        <FoundersOfficeHome />
        <BeliefLedger />
        <ProgramsContact />
      </main>
      <Footer />
    </div>
  );
}
