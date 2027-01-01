import { StudioPage } from "@/components/site/StudioPage";
import { EcosystemPortfolio, EmergingEcosystem } from "@/components/home/EcosystemPortfolio";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Ventures() {
  return <StudioPage title="Ecosystem · PlotArmour" description="The PlotArmour Business Acceleration Ecosystem: Keystone, Studio, Verity, Relay, Merch and Store, with distinct roles and readiness." path="/ventures" breadcrumb={[{label:"Home",href:"/"},{label:"Ecosystem",href:"/ventures"}]}>
    <section className="container-wide pb-14 pt-14 md:pt-20">
      <p className="mono-label">PlotArmour · Business Acceleration Ecosystem</p>
      <h1 className="mt-4 max-w-[19ch] font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">Meet the businesses and capabilities within PlotArmour.</h1>
      <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-subtle">Our ecosystem connects business advisory, digital work, operations, commercial workflows and physical commerce. These are distinct capability families with their own roles and readiness, not a claim that every initiative is a separate incorporated company or an available software product.</p>
      <Link to="/contact" className="studio-button studio-button-primary mt-6">Discuss your business <ArrowRight aria-hidden="true" className="h-4 w-4"/></Link>
    </section>
    <EcosystemPortfolio opening={false}/>
    <EmergingEcosystem/>
    <section className="container-wide border-t border-[var(--hairline)] py-14"><p className="text-lg text-subtle">Not sure where to begin?</p><Link to="/solutions" className="studio-button studio-button-secondary mt-4">Browse solutions <ArrowRight aria-hidden="true" className="h-4 w-4"/></Link></section>
  </StudioPage>;
}
