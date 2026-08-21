import { SiteHeader } from "./site/SiteHeader";
import { Footer } from "./Footer";
import { StudioLoader } from "./home/StudioLoader";
import { HomeHero } from "./home/HomeHero";
import { CapabilitiesGrid } from "./home/CapabilitiesGrid";
import { SelectedWorkHome } from "./home/SelectedWorkHome";
import { VenturePipeline } from "./home/VenturePipeline";
import { MethodSequence } from "./home/MethodSequence";
import { ProgramsContact } from "./home/ProgramsContact";

export function StudioHomepage() {
  return (
    <div className="min-h-screen bg-surface-0 text-ink">
      <StudioLoader />
      <SiteHeader />
      <main id="main">
        <HomeHero />
        <CapabilitiesGrid />
        <SelectedWorkHome />
        <VenturePipeline />
        <MethodSequence />
        <ProgramsContact />
      </main>
      <Footer />
    </div>
  );
}
