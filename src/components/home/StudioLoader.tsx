import { useEffect, useRef, useState } from "react";

/**
 * Control-room intro loader — counts 000 → 100 over ~1300ms (easeInOutCubic),
 * then slides up to reveal the page (PRD §15). Fully bypassed under
 * prefers-reduced-motion; content is never gated on the animation.
 */
const DURATION = 1300;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function StudioLoader() {
  const prefersReduced =
    typeof window !== "undefined" &&
    (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.location.search.includes("noloader"));

  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(prefersReduced);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (prefersReduced) return;
    document.body.style.overflow = "hidden";
    let raf = 0;
    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now;
      const elapsed = now - startRef.current;
      const t = Math.min(elapsed / DURATION, 1);
      setCount(Math.round(easeInOutCubic(t) * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        window.setTimeout(() => {
          document.body.style.overflow = "";
          setDone(true);
        }, 620);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, [prefersReduced]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-surface-0"
      style={{
        transform: leaving ? "translateY(-100%)" : "translateY(0)",
        transition: "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[13px] uppercase tracking-[0.2em] text-subtle">
          PlotArmour OS
        </span>
      </div>
      <div className="mt-4 font-mono text-[22vw] font-medium leading-none tabular-nums text-ink sm:text-[160px]">
        {count.toString().padStart(3, "0")}
      </div>
      <div className="mt-6 h-px w-56 overflow-hidden bg-surface-2">
        <div className="h-full bg-ink transition-[width] duration-100" style={{ width: `${count}%` }} />
      </div>
      <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
        Initializing control room
      </span>
    </div>
  );
}
