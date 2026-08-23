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
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-3xl space-y-6">
              <div className="flex items-center gap-2.5">
                <span className="rounded-sm bg-operations/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-operations font-semibold">
                  Client Case Study
                </span>
                <span className="text-white/20">|</span>
                <span className="text-[12px] text-subtle font-mono">PROFESSIONAL AUDIO</span>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
                PRO1ST
              </h1>
              
              <p className="font-mono text-sm uppercase tracking-wider text-research">
                Brand Identity · E-Commerce · System Configurator · Dealer Portals
              </p>

              <p className="text-xl leading-relaxed text-subtle">
                A detailed lookup at how PlotArmour Studio redesigned the PRO1ST digital catalog, engineered a high-speed headless storefront, and automated the dealer acquisition pipeline.
              </p>
            </div>
            <a
              href="https://pro1st.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-button studio-button-primary inline-flex items-center gap-2"
            >
              Visit live website <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </header>

        {/* Banner Display */}
        <div className="mt-12 overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1">
          <img
            src="/pro1st.png"
            alt="PRO1ST Professional Audio Storefront"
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
                PRO1ST arrived with a strong product vision: high-end professional audio equipment—mixers, amplifiers, speakers, and processors built loud and tuned for absolute clarity. However, their online storefront and dealer acquisition pipeline didn't reflect this premium positioning.
              </p>
              <p>
                The digital platform lacked conversion optimization, finding the right specifications for custom audio installations was slow and manual, and dealer applications were handled through fragmented email channels with no central database.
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
                  We refined the typographic wordmark, layout grids, and visual assets to project an elite, industrial aesthetic. We introduced strict art direction rules matching their professional audio positioning: built loud, tuned for clarity.
                </p>
              </div>

              {/* 2. Custom E-Commerce */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-semibold text-ink flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-engineering" />
                  02 / Custom Headless Storefront
                </h3>
                <p className="pl-3.5">
                  Built a custom, headless storefront optimized for catalog speed, dynamic product discovery, and friction-free dealer lookups. Wired it to handle high-fidelity images of professional amplifiers and mixers.
                </p>
              </div>

              {/* 3. Audio System Configurator & Dealer Pipeline */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-semibold text-ink flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-ai" />
                  03 / Audio Spec Configurator & Dealer Portal
                </h3>
                <p className="pl-3.5">
                  Introduced an interactive system specification tool. DJs, event organizers, and dealers can build custom audio packages online, getting instant technical recommendations and pricing specifications. We also built an integrated dealer application flow directly sync'd to the back-office database.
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
                      <td className="py-4 px-4 text-subtle/80">Standard template site with slow product loading.</td>
                      <td className="py-4 pl-4 text-ink">Custom, high-speed headless storefront with rapid catalog navigation.</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-ink">System Specification</td>
                      <td className="py-4 px-4 text-subtle/80">Manual phone and email inquiries to spec a setup.</td>
                      <td className="py-4 pl-4 text-ink">Interactive audio configurator with automatic spec reports.</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-ink">Dealer Onboarding</td>
                      <td className="py-4 px-4 text-subtle/80">Unstructured contact forms and fragmented emails.</td>
                      <td className="py-4 pl-4 text-ink">Integrated digital dealer application pipeline and CRM sync.</td>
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
                  <dd className="mt-1 font-semibold text-ink">PRO1ST Audio</dd>
                </div>
                <div>
                  <dt className="text-subtle font-mono uppercase tracking-wider text-[10px]">Services Rendered</dt>
                  <dd className="mt-1 space-y-1 text-ink">
                    <div>Brand Strategy & Identity</div>
                    <div>UI/UX & Web Design</div>
                    <div>Headless E-commerce</div>
                    <div>System Configurator</div>
                    <div>Dealer Portal CRM</div>
                  </dd>
                </div>
                <div>
                  <dt className="text-subtle font-mono uppercase tracking-wider text-[10px]">Ecosystem Impact</dt>
                  <dd className="mt-1 text-ink">
                    This case study demonstrates PlotArmour Studio's capacity to build powerful digital utility engines for specialized enterprise catalogs.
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
