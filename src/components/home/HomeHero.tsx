import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ECOSYSTEM_NODES, STUDIO, HEADLINE_LINES, HERO_SUPPORT, DISCIPLINES } from "@/content/studio";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";

const HERO_SCENE = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";


const accentVar: Record<string, string> = {
  research: "var(--research)",
  engineering: "var(--engineering)",
  ai: "var(--ai)",
  experiments: "var(--experiments)",
  journal: "var(--journal)",
  operations: "var(--operations)",
};

const EASE_OUT_CUBIC = [0.215, 0.61, 0.355, 1] as const;
const EASE_OUT_QUART = [0.165, 0.84, 0.44, 1] as const;



/** Reveals play once the intro loader has finished (hero-animation-spec §4). */
function useAfterLoader() {
  const reduce = useReducedMotion();
  const [revealed, setRevealed] = useState<boolean>(
    () => Boolean(reduce) || (typeof window !== "undefined" && (window as unknown as { __paLoaded?: boolean }).__paLoaded === true)
  );
  useEffect(() => {
    if (revealed) return;
    const on = () => setRevealed(true);
    window.addEventListener("pa:loaded", on);
    const fallback = window.setTimeout(() => setRevealed(true), 2200);
    return () => {
      window.removeEventListener("pa:loaded", on);
      window.clearTimeout(fallback);
    };
  }, [revealed]);
  return revealed;
}

/**
 * The 3D scene mounts only where it is actually shown. A `hidden lg:block`
 * wrapper still mounts the component, so phones would download the scene and
 * its WASM runtime for something they never see.
 */
function useSplineEligible() {
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches,
  );
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setWide(mql.matches);
    onChange(); // resolve once mounted, in case the first paint measured narrow
    mql.addEventListener("change", onChange);
    window.addEventListener("resize", onChange);
    return () => {
      mql.removeEventListener("change", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, []);
  return wide && !reduce;
}

export function HomeHero() {
  const revealed = useAfterLoader();
  const showScene = useSplineEligible();

  return (
    <>
      {/* Hero — liquid reveal background + overlaid thesis */}
      <section
        className="relative flex min-h-[100svh] items-center overflow-hidden"
        aria-labelledby="hero-heading"
      >
        {/* This Spotlight takes no `fill` — the ibelick build is gradient-driven
            (from-/via-/to- classes), unlike the aceternity SVG one. */}
        <Spotlight className="from-white/25 via-white/10 to-transparent" size={420} />

        <div className="container-wide pointer-events-none relative z-10 grid items-center gap-10 pb-16 pt-32 md:pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
          {/* Left — thesis */}
          <div className="pointer-events-auto max-w-[46rem]">
            <p className="mono-label mb-6 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-engineering animate-pulse" />
              PlotArmour OS · Core cockpit
            </p>
 
            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-ink"
            >
              {HEADLINE_LINES.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.22em] -mb-[0.22em] pt-[0.02em]">
                  <motion.span
                    className="block"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={revealed ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
                    transition={{ duration: 0.9, ease: EASE_OUT_CUBIC, delay: i * 0.12 }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
 
            <p className="mt-7 max-w-[54ch] text-lg leading-relaxed text-subtle md:text-xl">
              {HERO_SUPPORT.split(" ").map((word, i) => (
                <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={revealed ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE_OUT_QUART, delay: 0.4 + i * 0.022 }}
                  >
                    {word}
                  </motion.span>
                  {"\u00a0"}
                </span>
              ))}
            </p>
 
            <motion.div
              className="mt-9 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, ease: EASE_OUT_QUART, delay: 0.9 }}
            >
              <Link to="/ventures" className="studio-button studio-button-primary is-block">
                Explore the ecosystem
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="studio-button studio-button-secondary is-block">
                Build with PlotArmour
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
 
            <motion.dl
              className="mt-10 flex w-full flex-wrap gap-x-12 gap-y-4 border-t border-white/15 bg-transparent pt-6 [text-shadow:0_1px_10px_rgba(0,0,0,0.55)]"
              initial={{ opacity: 0 }}
              animate={revealed ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 1.05 }}
            >
              <div>
                <dt className="mono-label !text-white/70">Status</dt>
                <dd className="mt-1 text-sm text-white">{STUDIO.status}</dd>
              </div>
              <div>
                <dt className="mono-label !text-white/70">Operating ventures</dt>
                <dd className="mt-1 font-mono-nums text-sm text-white">{STUDIO.ventureCount}</dd>
              </div>
              <div>
                <dt className="mono-label !text-white/70">Model</dt>
                <dd className="mt-1 text-sm text-white">Long-horizon venture building</dd>
              </div>
              <div>
                <dt className="mono-label !text-white/70">Disciplines</dt>
                <dd className="mt-1 text-sm text-white">
                  {DISCIPLINES.map((d) => d.name).join(" · ")}
                </dd>
              </div>
            </motion.dl>
          </div>
        </div>

        {/* Right — interactive 3D, grounded bottom-right. Decorative: every claim
            stands without it, and it is lazy-loaded so it never blocks first paint. */}
        {showScene && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-auto absolute bottom-0 right-0 z-0 h-[80svh] w-full overflow-hidden lg:h-[90svh] lg:w-[65%] lg:translate-x-[8%] lg:translate-y-[3svh]"
            initial={{ opacity: 0 }}
            animate={revealed ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT_QUART, delay: 0.5 }}
          >
            <SplineScene scene={HERO_SCENE} className="h-full w-full" />
          </motion.div>
        )}
      </section>

      {/* Ecosystem — Studio core + its capability nodes (ring spacing derives from the count) */}
      <section className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="ecosystem-heading">
        <div className="container-wide grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div>
            <p className="mono-label">The ecosystem</p>
            <h2 id="ecosystem-heading" className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
              One Studio core, five capability layers.
            </h2>
            <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-subtle">
              Research, design, and engineering labs feed the ventures and the capability
              catalogue — a connected system, not a set of unrelated cards.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <p className="mono-label mb-3 lg:hidden">Studio core + {ECOSYSTEM_NODES.length} layers</p>
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="pointer-events-none absolute inset-0 hidden h-full w-full text-surface-2 lg:block"
            >
              <circle cx="200" cy="200" r="150" fill="none" stroke="var(--hairline)" strokeWidth="1" strokeDasharray="2 6" />
              <circle cx="200" cy="200" r="88" fill="none" stroke="var(--hairline)" strokeWidth="1" />
              {ECOSYSTEM_NODES.map((_, i) => {
                const a = (-90 + (i * 360) / ECOSYSTEM_NODES.length) * (Math.PI / 180);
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

            <div className="relative lg:aspect-square">
              <div className="absolute left-1/2 top-1/2 z-10 hidden h-[110px] w-[110px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-surface-1 text-center lg:flex">
                <img src="/logo-mark.png" alt="" aria-hidden="true" className="h-6 w-auto" />
                <span className="mt-1.5 px-2 text-[11px] font-medium leading-tight text-ink">Studio core</span>
              </div>

              <ol className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:mt-0 lg:block">
                {ECOSYSTEM_NODES.map((node, i) => {
                  const a = (-90 + (i * 360) / ECOSYSTEM_NODES.length) * (Math.PI / 180);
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
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: accentVar[node.accent] }} />
                          <span className="font-mono text-[9px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                        </span>
                        <span className="mt-1 text-[12px] font-medium leading-tight text-ink">{node.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
