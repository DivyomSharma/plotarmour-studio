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
        {/* Still backdrop: the poster for the 3D scene, and the whole hero on phones. */}
        <img
          src="/images/home-hero-backdrop.webp"
          alt=""
          aria-hidden="true"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />

        {/* This Spotlight takes no `fill` — the ibelick build is gradient-driven
            (from-/via-/to- classes), unlike the aceternity SVG one. */}
        <Spotlight className="from-white/25 via-white/10 to-transparent" size={420} />

        <div className="container-wide pointer-events-none relative z-10 grid items-center gap-10 pb-16 pt-32 md:pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
          {/* Left — thesis */}
          <div className="pointer-events-auto max-w-[46rem]">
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
              <Link to="/work" className="studio-button studio-button-primary is-block">
                Explore our work
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="studio-button studio-button-secondary is-block">
                Build with us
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
                <dt className="mono-label !text-white/70">Positioning</dt>
                <dd className="mt-1 text-sm text-white">Venture Building · Technology · Creative</dd>
              </div>
              <div>
                <dt className="mono-label !text-white/70">Philosophy</dt>
                <dd className="mt-1 text-sm text-white">One vision. Many builds.</dd>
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
    </>
  );
}
