import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/**
 * The builder progression — internship → fellowship → core operator. Candidates
 * ask "where does this lead?" before they ask "how do I apply?", so the path is
 * stated once, honestly, with the current cycle of each stage.
 */

interface Stage {
  index: string;
  name: string;
  body: string;
  cycle: string;
  open?: boolean;
  href?: string;
  linkLabel?: string;
}

const STAGES: Stage[] = [
  {
    index: "01",
    name: "Internship",
    body: "Structured tracks into an active build. You ship real work against a real roadmap, with feedback and a named reviewer.",
    cycle: "Applications open",
    open: true,
    href: "/intern",
    linkLabel: "See open tracks",
  },
  {
    index: "02",
    name: "Fellowship",
    body: "A work-first cohort for builders who have already contributed. You own a workstream inside a venture, guided by the operator accountable for it.",
    cycle: "Waitlist",
    href: "#waitlist",
    linkLabel: "Join the waitlist",
  },
  {
    index: "03",
    name: "Core operator",
    body: "A place on a venture team — ownership, decision rights, and a long-term stake in the company you helped build.",
    cycle: "By invitation",
  },
];

export function BuilderPath() {
  const [revealed, setRevealed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-80px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-12 border-t border-[var(--hairline)] pt-10">
      <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
        Where the Fellowship sits
      </h2>
      <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-subtle">
        One path, three stages. Each stage is earned by the work done in the one before it — there is
        no application that skips ahead.
      </p>

      <div ref={ref} className="relative mt-8">
        {/* Rail — decorative; the ordered list carries the sequence for assistive tech. */}
        <div
          aria-hidden="true"
          className="absolute left-[15px] top-2 bottom-2 w-px bg-[var(--hairline)] md:left-0 md:right-0 md:top-[15px] md:bottom-auto md:h-px md:w-auto"
        />

        <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
          {STAGES.map((stage, i) => (
            <li
              key={stage.name}
              className="relative pl-10 transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:pl-0 md:pt-10"
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? "translateY(0)" : "translateY(10px)",
                transitionDelay: `${i * 70}ms`,
              }}
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border bg-surface-0 font-mono text-[10px] md:top-0 ${
                  stage.open
                    ? "border-engineering/50 text-engineering"
                    : "border-[var(--hairline-strong)] text-subtle"
                }`}
              >
                {stage.index}
              </span>

              <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-ink">{stage.name}</h3>
                  <span
                    className={`rounded-sm px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] ${
                      stage.open ? "bg-engineering/15 text-engineering" : "bg-surface-2 text-subtle"
                    }`}
                  >
                    {stage.cycle}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-subtle">{stage.body}</p>
                {stage.href && stage.linkLabel && (
                  stage.href.startsWith("#") ? (
                    <a
                      href={stage.href}
                      className="mt-4 inline-block text-sm text-ink underline underline-offset-4 decoration-[var(--hairline-strong)] transition-colors duration-fast hover:decoration-ink"
                    >
                      {stage.linkLabel}
                    </a>
                  ) : (
                    <Link
                      to={stage.href}
                      className="mt-4 inline-block text-sm text-ink underline underline-offset-4 decoration-[var(--hairline-strong)] transition-colors duration-fast hover:decoration-ink"
                    >
                      {stage.linkLabel}
                    </Link>
                  )
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
