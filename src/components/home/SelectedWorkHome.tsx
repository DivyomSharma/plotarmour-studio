import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function SelectedWorkHome() {
  return (
    <section className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="selected-work-heading">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="mono-label">PROOF & EXECUTION</p>
            <h2 id="selected-work-heading" className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
              Selected client work.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-subtle">
              Proof that we can build it. We work with selected external brands to ship high-impact digital systems.
            </p>
          </div>
          <Link
            to="/work"
            className="group inline-flex items-center gap-1.5 text-sm text-subtle hover:text-ink transition-colors duration-fast"
          >
            View all work
            <ArrowRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Highlight Card: PRO1ST */}
        <div className="mt-12 overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1 hover:border-[var(--hairline-strong)] transition-all duration-standard group">
          <div className="grid gap-0 lg:grid-cols-2">
            {/* Image Banner */}
            <div className="relative aspect-[16/10] overflow-hidden bg-surface-0 lg:aspect-auto lg:h-full">
              <img
                src="/pro1st.png"
                alt="PRO1ST Professional Audio Showcase"
                className="img-bw h-full w-full object-cover group-hover:scale-[1.01] transition-transform duration-slow"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-1 via-transparent to-transparent lg:hidden" />
            </div>

            {/* Content Details */}
            <div className="flex flex-col justify-between p-6 md:p-10 lg:p-12">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-sm bg-operations/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-operations font-semibold">
                    Client Case Study
                  </span>
                  <span className="text-white/20">|</span>
                  <span className="text-[12px] text-subtle font-medium">PRO1ST Brand</span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-ink">
                  PRO1ST
                </h3>

                <p className="text-sm font-mono uppercase tracking-wider text-research">
                  Brand · E-commerce · System Configurator · Marketing
                </p>

                <p className="text-base leading-relaxed text-subtle">
                  A high-end headless e-commerce storefront for professional audio equipment. Custom brand identity systems, dealer portal applications, and real-time inventory synchronization built for high-performance sound setups.
                </p>

                <ul className="grid gap-3 sm:grid-cols-2 text-sm text-subtle">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-engineering" />
                    Custom Headless Storefront
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-engineering" />
                    Audio Spec Configurator
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-engineering" />
                    Dealer Application Portal
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-engineering" />
                    Visual Art Direction
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[var(--hairline)] flex flex-wrap gap-4">
                <a
                  href="https://pro1st.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-button studio-button-primary inline-flex items-center gap-2"
                >
                  Visit Website <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/work/pro1st"
                  className="studio-button studio-button-secondary inline-flex items-center gap-2"
                >
                  Read Case Study <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
