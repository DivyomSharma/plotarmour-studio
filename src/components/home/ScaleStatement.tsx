import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/** Counts up once when scrolled into view; renders the final value for reduced motion. */
function Count({ to, plus = false }: { to: number; plus?: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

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
        <p className="max-w-[28ch] font-display text-[clamp(1.9rem,4.6vw,3.9rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-ink/55 sm:max-w-[34ch] lg:max-w-[40ch]">
          Nearly <Count to={500} /> online customers. <Count to={50} plus /> bulk merchandise engagements for
          IITs, IIMs and <Count to={20} plus /> Delhi schools, colleges and universities.{" "}
          <Count to={15} plus /> technology client engagements. <Count to={100} plus /> interns and{" "}
          <Count to={10} plus /> employees along the way.
        </p>
        <p className="mt-10 max-w-[62ch] text-sm leading-relaxed text-subtle">
          Company-reported cumulative milestones. Categories overlap, so they are not a count of unique customers.
          We see them as markers on an ongoing journey, not the measure of what we want to build.
        </p>
      </div>
    </section>
  );
}
