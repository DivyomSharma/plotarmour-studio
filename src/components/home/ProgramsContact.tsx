import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROGRAMS, PROGRAM_CYCLE_LABEL, STUDIO } from "@/content/studio";

export function ProgramsContact() {
  return (
    <section className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="programs-heading">
      <div className="container-wide">
        {/* Programs */}
        <div className="max-w-2xl">
          <p className="mono-label">Learn on live work</p>
          <h2 id="programs-heading" className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
            Pathways into real company-building.
          </h2>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((program) => {
            const isOpen = program.cycle === "applications open";
            return (
              <li key={program.name}>
                <Link
                  to={program.href}
                  className="group flex h-full flex-col rounded-lg border border-[var(--hairline)] bg-surface-1 p-5 transition-colors duration-standard hover:border-[var(--hairline-strong)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-ink">{program.name}</h3>
                    <span
                      className={`rounded-sm px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] ${
                        isOpen
                          ? "bg-engineering/15 text-engineering"
                          : "bg-surface-2 text-subtle"
                      }`}
                    >
                      {PROGRAM_CYCLE_LABEL[program.cycle]}
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-subtle">{program.purpose}</p>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-subtle">
                    {program.commitment}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Dual contact paths — separated data + consent (PRD §15.5) */}
        <div className="mt-14 grid gap-3 md:grid-cols-2">
          <div className="flex flex-col rounded-lg border border-[var(--hairline)] bg-surface-1 p-7 md:p-9">
            <p className="mono-label">Venture & partnership</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.01em] text-ink">
              Bring an operational problem into the Studio.
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-subtle">
              For founders, operating partners, and enterprise leaders exploring a collaboration or a new
              venture.
            </p>
            <a
              href={STUDIO.ventureEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-button studio-button-primary mt-6 self-start"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="flex flex-col rounded-lg border border-[var(--hairline)] bg-surface-1 p-7 md:p-9">
            <p className="mono-label">Talent & programs</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.01em] text-ink">
              Find your way into the build.
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-subtle">
              For builders, interns, and fellows looking for a meaningful pathway into real work.
              Internship applications are open now.
            </p>
            <Link to="/intern" className="studio-button studio-button-secondary mt-6 self-start">
              Apply to the internship
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
