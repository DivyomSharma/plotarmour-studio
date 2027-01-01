import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";

const HERO_SCENE = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

const HERO_LINES = [
  "We help businesses grow.",
  "We plan people and procurement.",
  "We build business software.",
  "We design brands and websites.",
  "We automate work with AI.",
  "We make apparel and merch.",
  "We launch and run online stores.",
] as const;

const HOLD_MS = 2200;
const TYPE_MS = 55;
const ERASE_MS = 25;

const EASE_OUT_QUART = [0.165, 0.84, 0.44, 1] as const;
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
 * Let the headline and buying links paint before the optional WebGL player
 * competes for the network and main thread. Don't start it after the visitor
 * has already moved past the hero or hidden the tab.
 */
function useDeferredSpline(eligible: boolean) {
  const heroRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!eligible || ready) return;

    let delay: number | undefined;
    let idle: number | undefined;
    let firstFrame: number | undefined;
    let secondFrame: number | undefined;

    const visible = () => {
      const bounds = heroRef.current?.getBoundingClientRect();
      return Boolean(bounds && bounds.bottom > 0 && bounds.top < window.innerHeight)
        && document.visibilityState === "visible";
    };

    const mount = () => {
      idle = undefined;
      if (visible()) setReady(true);
    };

    const schedule = () => {
      if (document.readyState !== "complete" || !visible()
        || firstFrame !== undefined || secondFrame !== undefined || delay !== undefined || idle !== undefined) return;
      firstFrame = window.requestAnimationFrame(() => {
        firstFrame = undefined;
        secondFrame = window.requestAnimationFrame(() => {
          secondFrame = undefined;
          delay = window.setTimeout(() => {
            delay = undefined;
            if (!visible()) return;
            if (typeof window.requestIdleCallback === "function") {
              idle = window.requestIdleCallback(mount, { timeout: 1600 });
            } else {
              mount();
            }
          }, 1000);
        });
      });
    };

    const observer = typeof IntersectionObserver === "function"
      ? new IntersectionObserver(schedule)
      : undefined;
    if (heroRef.current) observer?.observe(heroRef.current);
    if (!observer) window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("load", schedule);
    document.addEventListener("visibilitychange", schedule);
    schedule();

    return () => {
      observer?.disconnect();
      if (!observer) window.removeEventListener("scroll", schedule);
      window.removeEventListener("load", schedule);
      document.removeEventListener("visibilitychange", schedule);
      if (firstFrame !== undefined) window.cancelAnimationFrame(firstFrame);
      if (secondFrame !== undefined) window.cancelAnimationFrame(secondFrame);
      if (delay !== undefined) window.clearTimeout(delay);
      if (idle !== undefined) window.cancelIdleCallback(idle);
    };
  }, [eligible, ready]);

  return { heroRef, showScene: eligible && ready };
}

/**
 * The headline appears immediately (no intro loader gate); supporting
 * copy and buttons use short fades. Reduced motion renders the
 * final state directly.
 */
export function HomeHero() {
  const reduce = useReducedMotion();
  const eligible = useSplineEligible();
  const { heroRef, showScene } = useDeferredSpline(eligible);
  const [typing, setTyping] = useState({ line: 0, count: HERO_LINES[0].length, erasing: false });
  const [headlinePaused, setHeadlinePaused] = useState(false);

  // The first line starts fully typed so the headline paints with the page.
  useEffect(() => {
    if (reduce || headlinePaused) return;
    const { line, count, erasing } = typing;
    const full = !erasing && count === HERO_LINES[line].length;
    const timer = window.setTimeout(() => {
      if (full) setTyping({ line, count, erasing: true });
      else if (erasing && count === 0) setTyping({ line: (line + 1) % HERO_LINES.length, count: 0, erasing: false });
      else setTyping({ line, count: count + (erasing ? -1 : 1), erasing });
    }, full ? HOLD_MS : erasing ? ERASE_MS : TYPE_MS);
    return () => window.clearTimeout(timer);
  }, [typing, headlinePaused, reduce]);

  const activeLine = reduce ? 0 : typing.line;
  const fade = (delay: number, y = 12) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: EASE_OUT_QUART, delay },
  });

  return (
    <section ref={heroRef} className="relative flex min-h-[86svh] items-center overflow-hidden" aria-labelledby="hero-heading">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_52%_70%_at_82%_58%,rgba(255,255,255,0.15),rgba(255,255,255,0.035)_36%,transparent_68%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,#050505_42%,rgba(5,5,5,0.76)_60%,rgba(5,5,5,0.15)_100%)]" />
      <Spotlight className="from-white/20 via-white/8 to-transparent" size={560} springOptions={{ stiffness: 120, damping: 24 }} />
      <div className="container-wide pointer-events-none relative z-10 grid items-center gap-10 pb-10 pt-24 md:pt-32 lg:grid-cols-[minmax(0,1.16fr)_minmax(28rem,0.84fr)] lg:gap-6 lg:pb-8">
        <div className="pointer-events-auto max-w-[58rem]">
          <motion.p className="mono-label mb-6 flex items-center gap-3 !text-white/65" {...fade(0)}>
            <span className="h-1.5 w-1.5 rounded-full bg-engineering shadow-[0_0_14px_rgba(34,197,94,0.9)]" />
            PlotArmour
            {!reduce && (
              <button
                type="button"
                aria-label={headlinePaused ? "Resume headline typing" : "Pause headline typing"}
                onClick={() => setHeadlinePaused((paused) => !paused)}
                className="ml-1 min-h-11 rounded px-2 font-sans text-xs font-medium normal-case tracking-normal text-white/70 underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                {headlinePaused ? "Resume" : "Pause"}
              </button>
            )}
          </motion.p>
          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.5rem,4vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.06em] text-ink"
          >
            <span className="sr-only">PlotArmour — Business Acceleration Ecosystem.</span>
            {/* All lines occupy the same grid cell so changes never move the buying links. */}
            <span aria-hidden="true" className="grid">
              {HERO_LINES.map((line, index) => {
                const active = index === activeLine;
                // Pausing or reduced motion shows the whole sentence, never half a word.
                const count = reduce || headlinePaused || !active ? line.length : typing.count;
                return (
                  <span key={line} className={`col-start-1 row-start-1 ${active ? "" : "invisible"}`}>
                    {/* The caret is the right edge of this shadow: a border or extra
                        box would add width or a break point and rewrap mid-type. */}
                    <span className={active && !reduce ? "shadow-[0.06em_0_0_rgb(var(--engineering-rgb))]" : undefined}>
                      {line.slice(0, count)}
                    </span>
                    <span className="invisible">{line.slice(count)}</span>
                  </span>
                );
              })}
            </span>
          </h1>

          <motion.p className="mt-7 max-w-[48ch] text-lg leading-relaxed text-subtle md:text-xl" {...fade(0.24)}>
            Business advisory, operations, technology, people, procurement and commerce. Based in India, open to working worldwide.
          </motion.p>

          <motion.div className="mt-9 flex flex-wrap items-center gap-3" {...fade(0.34)}>
            <Link to="/contact" className="studio-button studio-button-primary is-block">
              Discuss your business
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/work" className="studio-button studio-button-secondary is-block">
              See client work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <nav aria-label="Choose what you need" className="mt-7 grid gap-2 border-t border-white/15 pt-4 sm:flex sm:flex-wrap sm:gap-x-6">
            <Link to="/ventures/keystone" className="inline-flex min-h-11 items-center gap-1 text-sm text-ink underline-offset-4 hover:underline">Keystone advisory <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            <Link to="/services" className="inline-flex min-h-11 items-center gap-1 text-sm text-ink underline-offset-4 hover:underline">Technology <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            <Link to="/store" className="inline-flex min-h-11 items-center gap-1 text-sm text-ink underline-offset-4 hover:underline">Apparel &amp; Merch <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            <Link to="/launch-a-store" className="inline-flex min-h-11 items-center gap-1 text-sm text-ink underline-offset-4 hover:underline">Launch a Store <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </nav>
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
