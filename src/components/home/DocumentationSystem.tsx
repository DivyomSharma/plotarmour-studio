import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { DOC_SYSTEM } from "@/content/studio";

const accentVar: Record<string, string> = {
  research: "var(--research)",
  engineering: "var(--engineering)",
  ai: "var(--ai)",
  experiments: "var(--experiments)",
  journal: "var(--journal)",
  operations: "var(--operations)",
};

export function DocumentationSystem() {
  return (
    <section className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="docs-heading">
      <div className="container-wide">
        <div className="max-w-2xl">
          <p className="mono-label">Documentation is product</p>
          <h2 id="docs-heading" className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
            The evidence layer behind every venture.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-subtle">
            Research, blueprints, and knowledge are first-class Studio artefacts. The libraries publish
            as ventures reach validation — each entry with a named owner, status, and version.
          </p>
        </div>

        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {DOC_SYSTEM.map((entry) => (
            <Link
              key={entry.label}
              to={entry.href}
              className="group flex flex-col rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 transition-colors duration-standard hover:border-[var(--hairline-strong)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accentVar[entry.accent] }} />
                  <span className="font-display text-lg font-semibold text-ink">{entry.label}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-subtle transition-transform duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-subtle">{entry.description}</p>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                {entry.state}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
