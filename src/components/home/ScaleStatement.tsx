import { useLayoutEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { STUDIO_FIGURES } from "@/content/figures";

/** Counts up once when scrolled into view; renders the final value for reduced motion. */
function Count({ to, plus = false }: { to: number; plus?: boolean }) {
  const reduce = useReducedMotion();
  // The prerender browser must capture the settled milestone, not an
  // intermediate count. This also keeps automated accessibility captures calm.
  const prerendering = typeof navigator !== "undefined" && navigator.webdriver;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  // The server and first client render expose the real milestone. JS may then
  // replay the count once in view; without JS there is never a zero.
  const [value, setValue] = useState(to);

  // A layout effect preserves the final SSR/no-JS value while moving an
  // off-screen counter to its animation origin before the browser paints.
  // That avoids the visible final-value-to-zero flash from a passive effect.
  useLayoutEffect(() => {
    if (reduce || prerendering) return;

    // Start at zero only while this number is off-screen. This preserves the
    // real milestone for prerender/no-JS and eliminates a visible final-to-zero
    // jump when the section first enters the viewport.
    if (!inView) {
      const rect = ref.current?.getBoundingClientRect();
      const isVisible = rect && rect.bottom > 0 && rect.top < window.innerHeight;
      if (!isVisible) setValue(0);
      return;
    }

    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, prerendering, to]);

  return (
    <span
      ref={ref}
      className="font-mono-nums whitespace-nowrap border-b-2 border-ink/30 pb-[0.04em] text-ink"
      aria-label={`${to}${plus ? " plus" : ""}`}
    >
      <span aria-hidden="true">
        {value}
        {plus ? "+" : ""}
      </span>
    </span>
  );
}

export function ScaleStatement() {
  return (
    <section className="border-t border-[var(--hairline)] py-20 md:py-32" aria-labelledby="scale-heading">
      <div className="container-wide">
        <h2 id="scale-heading" className="sr-only">
          PlotArmour in numbers
        </h2>
        <div className="grid gap-12 lg:grid-cols-2">
          <FigureGroup title="Ecosystem" figures={STUDIO_FIGURES.ecosystem} />
          <FigureGroup title="Merch and company" figures={STUDIO_FIGURES.merchAndCompany} />
        </div>
        <p className="mt-10 max-w-[62ch] text-sm leading-relaxed text-subtle">{STUDIO_FIGURES.note}</p>
      </div>
    </section>
  );
}

function FigureGroup({ title, figures }: { title: string; figures: readonly { value: number; label: string }[] }) {
  return (
    <section className="border border-[var(--hairline-strong)] bg-surface-1/60" aria-label={title}>
      <p className="border-b border-[var(--hairline)] px-5 py-4 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-subtle md:px-7">{title}</p>
      <ul className="grid grid-cols-2 divide-x divide-y divide-[var(--hairline)] sm:grid-cols-3">
        {figures.map((figure) => (
          <li key={figure.label} className="min-h-36 px-5 py-6 md:min-h-44 md:px-7 md:py-8">
            <p className="font-mono-nums text-[clamp(2.55rem,6vw,5.25rem)] font-semibold leading-[0.82] tracking-[-0.075em] text-ink"><Count to={figure.value} plus /></p>
            <p className="mt-4 max-w-[13ch] text-xs leading-snug text-subtle md:text-sm">{figure.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
