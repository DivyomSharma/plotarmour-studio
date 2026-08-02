import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ECOSYSTEM_NODES, STUDIO } from "@/content/studio";

const accentVar: Record<string, string> = {
  research: "var(--research)",
  engineering: "var(--engineering)",
  ai: "var(--ai)",
  experiments: "var(--experiments)",
  journal: "var(--journal)",
  operations: "var(--operations)",
};

const headlineLines = ["Venture", "building engine"];

export function HomeHero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-32 md:pt-36 lg:pt-40" aria-labelledby="hero-heading">
      {/* Giant background watermark (decorative) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-24 select-none font-display text-[34vw] font-bold leading-none tracking-[-0.05em] text-ink/[0.02] lg:text-[24rem]"
      >
        OS
      </div>

      <div className="container-wide relative grid gap-14 pb-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10">
        {/* Left — thesis */}
        <div>
          <p className="mono-label mb-6 flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-engineering" />
            PlotArmour Studio · Operating record
          </p>

          <h1 id="hero-heading" className="font-display text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-ink">
            {headlineLines.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <p className="mt-7 max-w-[62ch] text-lg leading-relaxed text-subtle md:text-xl">
            {STUDIO.mission}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/ventures" className="studio-button studio-button-primary is-block">
              Explore the ecosystem
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={STUDIO.ventureEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-button studio-button-secondary is-block"
            >
              Build with PlotArmour
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Compact verified metadata — information, not decorative metrics */}
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-[var(--hairline)] pt-6">
            <div>
              <dt className="mono-label">Status</dt>
              <dd className="mt-1 text-sm text-ink">{STUDIO.status}</dd>
            </div>
            <div>
              <dt className="mono-label">Operating ventures</dt>
              <dd className="mt-1 font-mono-nums text-sm text-ink">{STUDIO.ventureCount}</dd>
            </div>
            <div>
              <dt className="mono-label">Model</dt>
              <dd className="mt-1 text-sm text-ink">Long-horizon venture building</dd>
            </div>
          </dl>
        </div>

        {/* Right — ecosystem diagram (decorative SVG + semantic node list) */}
        <div className="relative mx-auto w-full max-w-[480px]">
          <p className="mono-label mb-3 lg:hidden">The ecosystem · Studio core + 6 layers</p>
          {/* Decorative orbit rings + connectors (radial layout, lg only) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            className="pointer-events-none absolute inset-0 hidden h-full w-full text-surface-2 lg:block"
          >
            <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="200" cy="200" r="150" fill="none" stroke="var(--hairline)" strokeWidth="1" strokeDasharray="2 6" />
            <circle cx="200" cy="200" r="88" fill="none" stroke="var(--hairline)" strokeWidth="1" />
            {ECOSYSTEM_NODES.map((_, i) => {
              const a = (-90 + i * 60) * (Math.PI / 180);
              return (
                <line
                  key={i}
                  x1="200"
                  y1="200"
                  x2={200 + 150 * Math.cos(a)}
                  y2={200 + 150 * Math.sin(a)}
                  stroke="var(--hairline)"
                  strokeWidth="1"
                />
              );
            })}
          </svg>

          {/* Center hub */}
          <div className="relative lg:aspect-square">
            <div className="absolute left-1/2 top-1/2 z-10 hidden h-[110px] w-[110px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-surface-1 text-center lg:flex">
              <span className="grid h-7 w-7 place-items-center rounded-md border border-[var(--hairline-strong)] font-mono text-[10px] font-semibold text-ink">
                PA
              </span>
              <span className="mt-1.5 px-2 text-[11px] font-medium leading-tight text-ink">Studio core</span>
            </div>

            {/* Semantic ordered list of nodes — radial at lg, stacked below */}
            <ol className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:mt-0 lg:block">
              {ECOSYSTEM_NODES.map((node, i) => {
                const a = (-90 + i * 60) * (Math.PI / 180);
                const left = 50 + 46 * Math.cos(a);
                const top = 50 + 46 * Math.sin(a);
                return (
                  <li
                    key={node.id}
                    className="lg:absolute lg:w-[132px] lg:-translate-x-1/2 lg:-translate-y-1/2"
                    style={{ left: `${left}%`, top: `${top}%` }}
                  >
                    <Link
                      to={node.href}
                      aria-label={`${node.label} — ${node.description}`}
                      className="group flex h-full flex-col rounded-md border border-[var(--hairline)] bg-surface-1 p-2.5 transition-colors duration-fast hover:border-[var(--hairline-strong)] focus-visible:border-ink"
                    >
                      <span className="flex items-center gap-1.5">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: accentVar[node.accent] }}
                        />
                        <span className="font-mono text-[9px] text-subtle">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </span>
                      <span className="mt-1 text-[12px] font-medium leading-tight text-ink">
                        {node.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
