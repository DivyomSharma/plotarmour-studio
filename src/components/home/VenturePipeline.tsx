import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { VENTURE_PIPELINE, STAGE_LABEL, AVAILABILITY_LABEL } from "@/content/studio";
import { useVentures } from "@/hooks/useContent";
import { StateLoading, StateError } from "@/components/states/States";

const accentVar: Record<string, string> = {
  research: "var(--research)",
  engineering: "var(--engineering)",
  ai: "var(--ai)",
  experiments: "var(--experiments)",
  journal: "var(--journal)",
  operations: "var(--operations)",
};

export function VenturePipeline() {
  const { data: ventures, isLoading, isError, refetch } = useVentures();

  return (
    <section id="ventures" className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="pipeline-heading">
      <div className="container-wide">
        <div className="max-w-2xl">
          <p className="mono-label">The portfolio as a living system</p>
          <h2 id="pipeline-heading" className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
            Four operating ventures, one venture-building pipeline.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-subtle">
            Every venture moves through the same stages. Status is stated plainly — not implied by
            color — and no future names or traction are fabricated.
          </p>
        </div>

        {/* Stage rail */}
        <ol className="mt-12 hidden grid-cols-6 gap-0 md:grid" aria-hidden="true">
          {VENTURE_PIPELINE.map((stage, i) => (
            <li key={stage.id} className="relative">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-surface-2" />
                {i < VENTURE_PIPELINE.length - 1 && <span className="h-px flex-1 bg-[var(--hairline)]" />}
              </div>
              <span className="mt-3 block font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                {String(i + 1).padStart(2, "0")} {stage.label}
              </span>
            </li>
          ))}
        </ol>

        {/* Venture rows */}
        <div className="mt-8 grid gap-3">
          {isLoading && <StateLoading rows={4} label="Loading ventures" />}
          {isError && <StateError onRetry={() => refetch()} body="Couldn't load the venture pipeline. Your place is kept — try again." />}
          {ventures?.map((v) => {
            const stageIndex = VENTURE_PIPELINE.findIndex((s) => s.id === v.stage);
            const statusLabel = AVAILABILITY_LABEL[v.availability] ?? v.status;
            return (
              <Link
                key={v.slug}
                to={v.canonicalPath}
                className="group grid items-center gap-5 rounded-lg border border-[var(--hairline)] bg-surface-1 p-5 transition-colors duration-standard hover:border-[var(--hairline-strong)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] md:p-6"
              >
                {/* Identity */}
                <div className="flex items-start gap-3.5">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[var(--hairline-strong)] bg-surface-0 font-mono text-xs font-semibold text-ink overflow-hidden"
                    style={{ boxShadow: `inset 0 0 0 1px ${accentVar[v.accent]}22` }}
                  >
                    {["convoke", "keystone", "candor", "battalion"].includes(v.slug) ? (
                      <img
                        src={`/assets/logos/${v.slug}.png`}
                        alt={`${v.name} logo`}
                        className="h-full w-full object-contain p-1.5"
                      />
                    ) : (
                      v.mark
                    )}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">{v.name}</h3>
                    <p className="mt-0.5 text-[13px] text-subtle">{v.domain}</p>
                  </div>
                </div>

                {/* Stage + status */}
                <div>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {VENTURE_PIPELINE.map((s, i) => (
                      <span
                        key={s.id}
                        className="h-1.5 flex-1 rounded-full"
                        style={{ backgroundColor: i <= stageIndex ? accentVar[v.accent] : "var(--surface-2)" }}
                      />
                    ))}
                  </div>
                  <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                      Stage {stageIndex + 1}/6 · {STAGE_LABEL[v.stage]}
                    </span>
                    <span className="text-subtle">—</span>
                    <span className="text-ink">{statusLabel}</span>
                  </p>
                </div>

                {/* CTA */}
                <span className="inline-flex items-center gap-1.5 justify-self-start text-sm text-subtle transition-colors duration-fast group-hover:text-ink md:justify-self-end">
                  Open venture
                  <ArrowRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
