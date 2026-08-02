import { useEffect, useRef, useState } from "react";

/**
 * Intro page loader (hero-animation-spec §1). Counts 000 → 100 over ~1300ms
 * with easeInOutCubic, then springs up to reveal the page. On completion it
 * signals `pa:loaded` so the hero's staggered reveals begin only after the
 * loader unmounts. Fully bypassed under prefers-reduced-motion or ?noloader —
 * the signal fires immediately so content is never gated on the animation.
 */
const DURATION = 1300;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function signalLoaded() {
  (window as unknown as { __paLoaded?: boolean }).__paLoaded = true;
  window.dispatchEvent(new Event("pa:loaded"));
}

export function StudioLoader() {
  const bypass =
    typeof window !== "undefined" &&
    (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.location.search.includes("noloader"));

  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(bypass);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (bypass) {
      signalLoaded();
      return;
    }
    document.body.style.overflow = "hidden";
    let raf = 0;
    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now;
      const t = Math.min((now - startRef.current) / DURATION, 1);
      setCount(Math.round(easeInOutCubic(t) * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        signalLoaded();
        window.setTimeout(() => {
          document.body.style.overflow = "";
          setDone(true);
        }, 700);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, [bypass]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[120] flex flex-col justify-between rounded-b-[2rem] bg-[#050505] px-6 py-10 md:px-12 md:py-14"
      style={{
        transform: leaving ? "translateY(-100%)" : "translateY(0)",
        transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {/* Center block */}
      <div
        className="flex flex-1 flex-col items-center justify-center text-center"
        style={{
          opacity: leaving ? 0 : 1,
          transform: leaving ? "translateY(-12px)" : "translateY(0)",
          transition: "opacity 500ms ease, transform 500ms ease",
        }}
      >
        <img src="/logo-mark.png" alt="" className="h-12 w-auto" />
        <p className="mt-5 font-display text-sm font-semibold uppercase tracking-[0.32em] text-ink">
          PlotArmour
        </p>
        <p className="mt-2 text-sm text-subtle">Bold ideas, shipped with precision.</p>
      </div>

      {/* Progress row */}
      <div
        className="mx-auto w-full max-w-[520px]"
        style={{ opacity: leaving ? 0 : 1, transition: "opacity 400ms ease" }}
      >
        <div className="h-px w-full overflow-hidden bg-surface-2">
          <div className="h-full bg-ink transition-[width] duration-100" style={{ width: `${count}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
          <span>Loading</span>
          <span className="tabular-nums text-ink">{count.toString().padStart(3, "0")}</span>
        </div>
      </div>
    </div>
  );
}
