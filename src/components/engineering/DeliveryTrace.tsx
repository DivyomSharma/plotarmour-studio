import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

type DeliveryPhase = {
  step: string;
  title: string;
  body: string;
};

type DeliveryTraceProps = {
  phases: DeliveryPhase[];
};

/** The method is complete without JS; GSAP only choreographs its first viewing. */
export default function DeliveryTrace({ phases }: DeliveryTraceProps) {
  const root = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element || hasEntered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      // Fire before the stages are on screen, so they are not hidden after being seen.
      { rootMargin: "0px 0px -48px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [hasEntered]);

  useGSAP(
    () => {
      if (!hasEntered) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const stages = gsap.utils.toArray<HTMLElement>("[data-delivery-stage]");
        const signals = gsap.utils.toArray<HTMLElement>("[data-delivery-signal]");
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

        timeline
          .set([...stages, ...signals], { opacity: 0 })
          .set(stages, { y: 22 })
          .set(signals, { scaleX: 0, transformOrigin: "left center" })
          .to(stages, { opacity: 1, y: 0, duration: 0.56, stagger: 0.12 })
          .to(signals, { opacity: 1, scaleX: 1, duration: 0.38, stagger: 0.1 }, "<0.08");
      });

      return () => {
        media.revert();
      };
    },
    { dependencies: [hasEntered], scope: root, revertOnUpdate: true },
  );

  return (
    <section
      ref={root}
      aria-labelledby="delivery-trace-title"
      className="mt-12 border-t border-[var(--hairline)] pt-10"
      onPointerEnter={() => setHasEntered(true)}
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-end">
        <h2 id="delivery-trace-title" className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
          A delivery trace, not a handoff
        </h2>
        <p className="max-w-[62ch] text-base leading-relaxed text-subtle lg:justify-self-end">
          The brief changes shape as decisions are tested. Each phase leaves behind something the next can use,
          so production is a consequence of the work rather than a separate event.
        </p>
      </div>

      <ol className="mt-8 grid gap-0 overflow-hidden border border-[var(--hairline)] bg-surface-1 md:grid-cols-5 md:rounded-lg">
        {phases.map((phase, index) => (
          <li
            key={phase.step}
            data-delivery-stage
            className="relative min-w-0 border-b border-[var(--hairline)] px-5 py-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-[0.14em] text-subtle">{phase.step}</span>
              {index < phases.length - 1 ? (
                <span data-delivery-signal aria-hidden="true" className="hidden h-px w-6 bg-[var(--engineering)] md:block" />
              ) : null}
            </div>
            <h3 className="mt-8 font-display text-xl font-semibold tracking-[-0.02em] text-ink">{phase.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-subtle">{phase.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
