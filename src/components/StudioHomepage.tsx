import { SiteHeader } from "./site/SiteHeader";
import { Footer } from "./Footer";
import { HomeHero } from "./home/HomeHero";
import { OriginTimeline } from "./home/OriginTimeline";
import { ExecutionArms } from "./home/ExecutionArms";
import { VentureUniverse } from "./home/VentureUniverse";
import { SelectedWorkHome } from "./home/SelectedWorkHome";
import { FoundersOfficeHome } from "./home/FoundersOfficeHome";
import { BeliefLedger } from "./home/BeliefLedger";
import { ProgramsContact } from "./home/ProgramsContact";
import { MerchSection } from "./home/MerchSection";
import { ProblemSystemProof } from "./home/ProblemSystemProof";

/** Buying routes and delivered client work come before the company story. */
export function StudioHomepage() {
  return (
    <div className="min-h-screen bg-surface-0 text-ink">
      <SiteHeader />
      <main id="main">
        <HomeHero />
        <SelectedWorkHome />
        <ExecutionArms />
        <OriginTimeline />
        <ProblemSystemProof />
        <MerchSection />
        <VentureUniverse />
        <FoundersOfficeHome />
        <BeliefLedger />
        <ProgramsContact />
      </main>
      <Footer />
    </div>
  );
}
