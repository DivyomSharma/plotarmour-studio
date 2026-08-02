import { Plus } from "lucide-react";
import { METHOD_STAGES } from "@/content/studio";

export function MethodSequence() {
  return (
    <section id="method" className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="method-heading">
      <div className="container-wide">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
          <div className="max-w-xl">
            <p className="mono-label">The method</p>
            <h2 id="method-heading" className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
              One repeatable path from evidence to a company.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-subtle">
            Seven stages, each with a question it answers, an accountable owner, and a decision gate.
            Open any stage — the detail is here, not gated behind the interaction.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {METHOD_STAGES.map((stage) => (
            <details key={stage.index} className="group" open={stage.index === 1}>
              <summary className="flex cursor-pointer list-none items-center gap-5 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-sm tabular-nums text-subtle">
                  {String(stage.index).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span className="font-display text-xl font-semibold tracking-[-0.01em] text-ink md:text-2xl">
                    {stage.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-subtle">{stage.question}</span>
                </span>
                <Plus className="h-5 w-5 shrink-0 text-subtle transition-transform duration-standard group-open:rotate-45" />
              </summary>

              <div className="grid gap-6 pb-7 pl-0 md:grid-cols-2 md:pl-[52px] lg:grid-cols-4">
                <MethodField label="Inputs" value={stage.inputs} />
                <MethodField label="Activities" value={stage.activities} />
                <MethodField label="Outputs" value={stage.outputs} />
                <MethodField label={`Gate · ${stage.owner}`} value={stage.gate} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function MethodField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mono-label">{label}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink">{value}</p>
    </div>
  );
}
