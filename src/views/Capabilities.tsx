import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { StudioPage } from "@/components/site/StudioPage";
import { StateLoading, StateError, StateNoResults } from "@/components/states/States";
import { useCapabilities } from "@/hooks/useContent";
import type { Capability } from "@/content/types";

const accentVar: Record<string, string> = {
  research: "var(--research)",
  engineering: "var(--engineering)",
  ai: "var(--ai)",
  experiments: "var(--experiments)",
  journal: "var(--journal)",
  operations: "var(--operations)",
};

export default function Capabilities() {
  const { data, isLoading, isError, refetch } = useCapabilities();
  const [params, setParams] = useSearchParams();
  const discipline = params.get("discipline") ?? "";
  const maturity = params.get("maturity") ?? "";

  const { disciplines, maturities } = useMemo(() => {
    const d = new Set<string>();
    const m = new Set<string>();
    (data ?? []).forEach((c) => {
      d.add(c.discipline);
      m.add(c.maturity);
    });
    return { disciplines: [...d], maturities: [...m] };
  }, [data]);

  const filtered = useMemo(
    () =>
      (data ?? []).filter(
        (c) => (!discipline || c.discipline === discipline) && (!maturity || c.maturity === maturity)
      ),
    [data, discipline, maturity]
  );

  const setFilter = (key: "discipline" | "maturity", value: string) => {
    const next = new URLSearchParams(params);
    if (!value || next.get(key) === value) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };
  const clearAll = () => setParams(new URLSearchParams(), { replace: true });
  const hasFilters = Boolean(discipline || maturity);

  return (
    <StudioPage
      title="Capabilities · PlotArmour Studio"
      description="The PlotArmour Studio capability catalogue, filterable by discipline and maturity — a browsable internal vocabulary of what the Studio does."
      path="/capabilities"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Capabilities", href: "/capabilities" },
      ]}
    >
      <section className="container-wide py-14 md:py-20">
        <p className="mono-label">What the Studio does</p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
          A browsable catalogue of Studio capabilities.
        </h1>
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-subtle">
          A structured index — not marketing copy. Each capability names a discipline, its outcomes,
          and where it connects to a venture or blueprint. Filter to find one.
        </p>

        {/* Filters */}
        <div className="mt-10 flex flex-col gap-4 border-y border-[var(--hairline)] py-5">
          <ChipRow label="Discipline" active={discipline} options={disciplines} onSelect={(v) => setFilter("discipline", v)} />
          <ChipRow label="Maturity" active={maturity} options={maturities} onSelect={(v) => setFilter("maturity", v)} capitalize />
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
              {filtered.length} of {data?.length ?? 0}
              {hasFilters && ` · ${[discipline, maturity].filter(Boolean).join(" · ")}`}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle underline-offset-4 hover:text-ink hover:underline"
              >
                Clear all
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="mt-8">
          {isLoading && <StateLoading rows={4} />}
          {isError && <StateError onRetry={() => refetch()} />}
          {!isLoading && !isError && filtered.length === 0 && <StateNoResults onClear={clearAll} />}
          <div className="grid gap-3 md:grid-cols-2">
            {filtered.map((c) => (
              <CapabilityCard key={c.id} capability={c} />
            ))}
          </div>
        </div>
      </section>
    </StudioPage>
  );
}

function ChipRow({
  label, active, options, onSelect, capitalize,
}: {
  label: string; active: string; options: string[]; onSelect: (v: string) => void; capitalize?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 w-20 shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">{label}</span>
      {options.map((opt) => {
        const on = active === opt;
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={on}
            onClick={() => onSelect(opt)}
            className={`rounded-md border px-3 py-1.5 text-[13px] transition-colors duration-fast ${capitalize ? "capitalize" : ""} ${
              on
                ? "border-ink bg-ink text-surface-0"
                : "border-[var(--hairline)] bg-surface-1 text-subtle hover:border-[var(--hairline-strong)] hover:text-ink"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function CapabilityCard({ capability: c }: { capability: Capability }) {
  return (
    <article className="flex flex-col rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accentVar[c.accent] }} />
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">{c.discipline}</span>
        </span>
        <span className="rounded-sm bg-surface-2 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] capitalize text-subtle">
          {c.maturity}
        </span>
      </div>
      <h2 className="mt-3 font-display text-lg font-semibold text-ink">{c.name}</h2>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-subtle">{c.definition}</p>

      <div className="mt-4">
        <p className="mono-label">Outcomes</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {c.outcomes.map((o) => (
            <li key={o} className="rounded-md border border-[var(--hairline)] px-2 py-1 text-[12px] text-subtle">
              {o}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
