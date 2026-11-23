import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HEADLINE_LINES, HERO_SUPPORT } from "@/content/studio";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";

const HERO_SCENE = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

const EASE_OUT_CUBIC = [0.215, 0.61, 0.355, 1] as const;
const EASE_OUT_QUART = [0.165, 0.84, 0.44, 1] as const;
const HERO_DISCIPLINES = ["Brand", "Design Engineering", "Growth", "Intelligence"] as const;

function ServiceType({ reduce }: { reduce: boolean | null }) {
  const [serviceIndex, setServiceIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const service = HERO_DISCIPLINES[serviceIndex];

  useEffect(() => {
    if (reduce) return undefined;

    const atEnd = characterCount === service.length;
    const atStart = characterCount === 0;
    const delay = deleting ? 32 : atEnd ? 1400 : 48;
    const timeout = window.setTimeout(() => {
      if (atEnd && !deleting) {
        setDeleting(true);
      } else if (atStart && deleting) {
        setServiceIndex((index) => (index + 1) % HERO_DISCIPLINES.length);
        setDeleting(false);
      } else {
        setCharacterCount((count) => count + (deleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [characterCount, deleting, reduce, service.length]);

  if (reduce) return <span>Brand · Design Engineering · Growth · Intelligence</span>;

  return (
    <span aria-hidden="true" className="inline-flex min-w-[19ch] items-baseline text-ink">
      {service.slice(0, characterCount)}
      <span className="ml-0.5 inline-block h-[1em] w-px translate-y-0.5 bg-engineering animate-pulse" />
    </span>
  );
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
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return wide && !reduce;
}

/**
 * Hero copy enters on mount (no intro loader gate): two headline lines, then
 * the paragraph, buttons and strip as single fades. Reduced motion renders the
 * final state directly.
 */
export function HomeHero() {
  const reduce = useReducedMotion();
  const showScene = useSplineEligible();
  const fade = (delay: number, y = 12) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: EASE_OUT_QUART, delay },
  });

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden" aria-labelledby="hero-heading">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_52%_70%_at_82%_58%,rgba(255,255,255,0.15),rgba(255,255,255,0.035)_36%,transparent_68%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,#050505_42%,rgba(5,5,5,0.76)_60%,rgba(5,5,5,0.15)_100%)]" />
      <Spotlight className="from-white/20 via-white/8 to-transparent" size={560} springOptions={{ stiffness: 120, damping: 24 }} />
      <div className="container-wide pointer-events-none relative z-10 grid items-center gap-10 pb-10 pt-32 md:pt-36 lg:grid-cols-[minmax(0,1.16fr)_minmax(28rem,0.84fr)] lg:gap-6 lg:pb-8">
        <div className="pointer-events-auto max-w-[58rem]">
          <motion.p className="mono-label mb-6 flex items-center gap-3 !text-white/65" {...fade(0)}>
            <span className="h-1.5 w-1.5 rounded-full bg-engineering shadow-[0_0_14px_rgba(34,197,94,0.9)]" />
            PlotArmour OS · Core cockpit
          </motion.p>
          <h1
            id="hero-heading"
            className="font-display text-[clamp(3rem,4vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-ink"
          >
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className="-mb-[0.22em] block overflow-hidden pb-[0.22em] pt-[0.02em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6, ease: EASE_OUT_CUBIC, delay: i * 0.08 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="mono-label mt-5 flex items-center gap-2 !text-white/65" {...fade(0.18, 6)}>
            <span className="text-white/40">Execution layer:</span>
            <ServiceType reduce={reduce} />
            <span className="sr-only">Brand, Design Engineering, Growth, and Intelligence.</span>
          </motion.p>

          <motion.p className="mt-7 max-w-[48ch] text-lg leading-relaxed text-subtle md:text-xl" {...fade(0.24)}>
            {HERO_SUPPORT}
          </motion.p>

          <motion.div className="mt-9 flex flex-wrap items-center gap-3" {...fade(0.34)}>
            <Link to="/work" className="studio-button studio-button-primary is-block">
              Explore our work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="studio-button studio-button-secondary is-block">
              Build with us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.dl className="mt-9 flex w-full max-w-[52rem] flex-wrap gap-x-12 gap-y-5 border-t border-white/15 pt-5" {...fade(0.44, 0)}>
            <div>
              <dt className="mono-label !text-white/70">Status</dt>
              <dd className="mt-1 text-sm text-white">Actively building</dd>
            </div>
            <div>
              <dt className="mono-label !text-white/70">Operating ventures</dt>
              <dd className="mt-1 text-sm text-white">5</dd>
            </div>
            <div>
              <dt className="mono-label !text-white/70">Model</dt>
              <dd className="mt-1 text-sm text-white">Long-horizon venture building</dd>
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
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE_OUT_QUART, delay: 0.2 }}
        >
          <SplineScene scene={HERO_SCENE} className="h-full w-full" />
        </motion.div>
      )}
    </section>
  );
}
