import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { DISCIPLINES } from "@/content/studio";

const accentVar: Record<string, string> = {
  research: "var(--research)",
  engineering: "var(--engineering)",
  ai: "var(--ai)",
  experiments: "var(--experiments)",
  journal: "var(--journal)",
  operations: "var(--operations)",
};

/**
 * The four disciplines, as a system rather than a card wall: one open row at a
 * time on desktop, driven by hover or keyboard focus. Below `lg` every row is
 * open — a hover affordance is not a place to hide the only copy that explains
 * what the Studio does.
 */
export function CapabilitiesGrid() {
  const [activeId, setActiveId] = useState(DISCIPLINES[0].id);

  return (
    <section
      className="border-t border-[var(--hairline)] py-20 md:py-28"
      aria-labelledby="disciplines-heading"
    >
      <div className="container-wide">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="mono-label">Four disciplines · one execution layer</p>
            <h2
              id="disciplines-heading"
              className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink"
            >
              We build the things companies run on — and grow with.
            </h2>
          </div>
          <p className="max-w-[56ch] text-lg leading-relaxed text-subtle">
            Brand, design engineering, growth, and intelligence are not four
            departments quoting each other. They are one operating model, applied
            to our own ventures first and to the companies we build with second.
          </p>
        </div>

        <ul className="mt-14 border-t border-[var(--hairline)]">
          {DISCIPLINES.map((discipline) => {
            const accent = accentVar[discipline.accent];
            const active = activeId === discipline.id;

            return (
              <li
                key={discipline.id}
                data-active={active}
                className="group relative border-b border-[var(--hairline)]"
                onMouseEnter={() => setActiveId(discipline.id)}
              >
                {/* Accent rail — the only colour in the row, and it reads as state. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-full w-px origin-top scale-y-0 transition-transform duration-standard group-data-[active=true]:scale-y-100"
                  style={{ backgroundColor: accent }}
                />

                <Link
                  to={discipline.href}
                  onFocus={() => setActiveId(discipline.id)}
                  className="block py-8 pl-5 pr-2 transition-colors duration-standard focus-visible:outline-none focus-visible:bg-surface-1 md:py-10 md:pl-8"
                >
                  <div className="flex items-baseline gap-4 md:gap-8">
                    <span className="font-mono text-[11px] text-subtle transition-colors duration-standard group-data-[active=true]:text-ink">
                      {discipline.index}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[clamp(1.6rem,4.4vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-subtle transition-colors duration-standard group-data-[active=true]:text-ink">
                        {discipline.name}
                      </h3>
                      <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-subtle md:text-lg">
                        {discipline.line}
                      </p>

                      {/* 0fr → 1fr keeps the reveal on the compositor and needs no
                          measured height; open by default until `lg`. */}
                      <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out lg:grid-rows-[0fr] lg:group-data-[active=true]:grid-rows-[1fr]">
                        <div className="overflow-hidden">
                          <div className="pt-5">
                            <p className="max-w-[62ch] text-sm leading-relaxed text-subtle">
                              {discipline.body}
                            </p>
                            <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-2">
                              {discipline.practices.map((practice) => (
                                <li
                                  key={practice}
                                  className="rounded-sm border border-[var(--hairline)] bg-surface-1 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-subtle"
                                >
                                  {practice}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-3 hidden h-5 w-5 shrink-0 self-start text-subtle transition-all duration-standard group-data-[active=true]:translate-x-0.5 group-data-[active=true]:text-ink md:block"
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
