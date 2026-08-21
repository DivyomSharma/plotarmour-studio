import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";

export default function WorkPro1st() {
  return (
    <StudioPage
      title="PRO1ST Case Study · PlotArmour Studio"
      description="Read how PlotArmour Studio redesigned the PRO1ST brand, engineered a custom e-commerce solution, and built a physical-to-digital QR clothing verification system."
      path="/work/pro1st"
    >
      <article className="container-wide py-12 md:py-20">
        {/* Back Link */}
        <Link
          to="/work"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle hover:text-ink transition-colors duration-fast"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to work
        </Link>

        {/* Hero Section */}
        <header className="mt-8 border-b border-[var(--hairline)] pb-12">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="rounded-sm bg-operations/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-operations font-semibold">
                Client Case Study
              </span>
              <span className="text-white/20">|</span>
              <span className="text-[12px] text-subtle font-mono">STREETWEAR EXPERIENCES</span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
              PRO1ST
            </h1>
            
            <p className="font-mono text-sm uppercase tracking-wider text-research">
              Brand Identity · E-Commerce · Physical QR Tag Validation · Growth Collateral
            </p>

            <p className="text-xl leading-relaxed text-subtle">
              A detailed lookup at how PlotArmour Studio took PRO1ST from a standard local apparel project to an elite, physical-digital streetwear brand with verifiable item provenance.
            </p>
          </div>
        </header>

        {/* Banner Display */}
        <div className="mt-12 overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1">
          <img
            src="/plotarmr.png"
            alt="PRO1ST Digital Experience"
            className="img-bw w-full aspect-[16/6] object-cover"
          />
        </div>

        {/* Narrative Grid */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_340px]">
          {/* Main Case Study */}
          <div className="space-y-12 leading-relaxed text-subtle">
            {/* Context & Brief */}
            <section className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-ink">The Challenge & The Brief</h2>
              <p>
                PRO1ST arrived with a strong product vision: luxury streetwear garments with custom cuts and heavyweight fabrics. However, their online storefront and brand touchpoints didn't reflect this premium status.
              </p>
              <p>
                The digital platform lacked conversion optimization, the catalog layout made inventory navigation slow, and there was no way to verify product authenticity—a major concern in the collectible streetwear market.
              </p>
            </section>

            {/* Core Implementation Areas */}
            <section className="space-y-8 border-t border-[var(--hairline)] pt-12">
              <h2 className="font-display text-2xl font-semibold text-ink">Ecosystem Solutions Delivered</h2>

              {/* 1. Brand Identity */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-semibold text-ink flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-research" />
                  01 / Brand Strategy & Visual Identity
                </h3>
                <p className="pl-3.5">
                  We refined the typography system, visual assets, and brand guidelines to project an elite, clean aesthetic. We introduced strict art direction rules for photography, packaging, and digital interfaces.
                </p>
              </div>

              {/* 2. Custom E-Commerce */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-semibold text-ink flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-engineering" />
                  02 / Custom E-Commerce Platform
                </h3>
                <p className="pl-3.5">
                  Built a custom storefront optimized for speed, product discovery, and friction-free conversion. Wired it directly into automated inventory management systems to sync stock counts instantly across warehouses.
                </p>
              </div>

              {/* 3. Physical-Digital QR Verification */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-semibold text-ink flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-ai" />
                  03 / QR Clothing Tag Validation
                </h3>
                <p className="pl-3.5">
                  Every garment ships with a custom, woven neck tag featuring a unique secure QR code. Scanning the code routes the user to a secure verification workspace proving item authenticity, serial number, and drop details, combatting duplicates.
                </p>
              </div>
            </section>

            {/* Before and After Table */}
            <section className="space-y-6 border-t border-[var(--hairline)] pt-12">
              <h2 className="font-display text-2xl font-semibold text-ink">Transformation Matrix</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--hairline)] font-mono text-[10px] uppercase tracking-wider text-subtle">
                      <th className="py-3 pr-4">Focus Area</th>
                      <th className="py-3 px-4">Original Setup</th>
                      <th className="py-3 pl-4">PlotArmour Studio Redesign</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline)]">
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-ink">Online Store</td>
                      <td className="py-4 px-4 text-subtle/80">Standard template site with generic grids.</td>
                      <td className="py-4 pl-4 text-ink">Custom, high-speed, and conversion-optimized headless shop layout.</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-ink">Item Authentication</td>
                      <td className="py-4 px-4 text-subtle/80">None. High risk of counterfeit duplication.</td>
                      <td className="py-4 pl-4 text-ink">Secure physical woven QR tags with verifiable digital provenance pages.</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-ink">Brand Aesthetics</td>
                      <td className="py-4 px-4 text-subtle/80">Basic logos and inconsistent marketing graphics.</td>
                      <td className="py-4 pl-4 text-ink">Consistent art direction guidelines, typography systems, and packaging templates.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Sidebar Metadata */}
          <aside className="space-y-6">
            <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 space-y-4">
              <h3 className="font-display text-sm font-semibold text-ink">PROJECT META</h3>
              <dl className="space-y-3.5 text-xs">
                <div>
                  <dt className="text-subtle font-mono uppercase tracking-wider text-[10px]">Client</dt>
                  <dd className="mt-1 font-semibold text-ink">PRO1ST Streetwear</dd>
                </div>
                <div>
                  <dt className="text-subtle font-mono uppercase tracking-wider text-[10px]">Services Rendered</dt>
                  <dd className="mt-1 space-y-1 text-ink">
                    <div>Brand Strategy & Identity</div>
                    <div>UI/UX & Web Design</div>
                    <div>Headless E-commerce</div>
                    <div>QR Provenance Tech</div>
                    <div>Marketing Production</div>
                  </dd>
                </div>
                <div>
                  <dt className="text-subtle font-mono uppercase tracking-wider text-[10px]">Ecosystem Impact</dt>
                  <dd className="mt-1 text-ink">
                    This case study represents PlotArmour Studio's ability to wire advanced digital infrastructure directly into physical consumer products.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 space-y-4">
              <h4 className="font-display text-sm font-semibold text-ink">Need similar execution?</h4>
              <p className="text-[13px] leading-relaxed text-subtle">
                Let's discuss how we can build brand systems, e-commerce networks, or custom automations for your business.
              </p>
              <Link
                to="/contact"
                className="studio-button studio-button-primary w-full text-center inline-block"
              >
                Start a project
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </StudioPage>
  );
}
