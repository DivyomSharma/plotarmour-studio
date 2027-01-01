import { SiteHeader } from "./site/SiteHeader";
import { Footer } from "./Footer";
import { HomeHero } from "./home/HomeHero";
import { EcosystemPortfolio, EmergingEcosystem } from "./home/EcosystemPortfolio";
import { BusinessPathways } from "./home/BusinessPathways";
import { SelectedWorkHome } from "./home/SelectedWorkHome";
import { FoundersOfficeHome } from "./home/FoundersOfficeHome";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/** Corporate front door: understand the ecosystem before exploring what to buy. */
export function StudioHomepage() {
  return (
    <div className="min-h-screen bg-surface-0 text-ink">
      <SiteHeader />
      <main id="main">
        <HomeHero />
        <EcosystemPortfolio />
        <BusinessPathways />
        <SelectedWorkHome />
        <EmergingEcosystem />
        <FoundersOfficeHome />
        <section className="border-t border-[var(--hairline)] py-16 md:py-24" aria-labelledby="company-contact">
          <div className="container-wide grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] lg:items-end">
            <div><p className="mono-label">India-based · Founder-led</p><h2 id="company-contact" className="mt-4 max-w-[20ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">Let’s work out what comes next.</h2><p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-subtle">Tell us what your business needs to change, make or build. Start with one clear objective. We’ll discuss the appropriate path and scope before committing to work.</p></div>
            <div className="flex flex-wrap items-center gap-3"><Link to="/contact" className="studio-button studio-button-primary">Discuss your business <ArrowRight aria-hidden="true" className="h-4 w-4"/></Link><Link to="/about" className="studio-button studio-button-secondary">About PlotArmour</Link><Link to="/partnerships" className="studio-button studio-button-secondary">Partner with us</Link><Link to="/intern" className="inline-flex min-h-11 items-center text-sm text-subtle hover:text-ink">Careers &amp; programmes</Link></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
