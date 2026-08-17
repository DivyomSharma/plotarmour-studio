import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { StateLoading, StateError, StateNoResults } from "@/components/states/States";
import { useVentures } from "@/hooks/useContent";
import { STAGE_LABEL, AVAILABILITY_LABEL } from "@/content/studio";
import type { Venture } from "@/content/types";

const accentVar: Record<string, string> = {
  research: "var(--research)",
  engineering: "var(--engineering)",
  ai: "var(--ai)",
  experiments: "var(--experiments)",
  journal: "var(--journal)",
  operations: "var(--operations)",
};

type FilterKey = "domain" | "stage";

export default function Ventures() {
  const { data: ventures, isLoading, isError, refetch } = useVentures();
  const [params, setParams] = useSearchParams();

  const activeDomain = params.get("domain") ?? "";
  const activeStage = params.get("stage") ?? "";

  const { domains, stages } = useMemo(() => {
    const d = new Set<string>();
    const s = new Set<string>();
    (ventures ?? []).forEach((v) => {
      d.add(v.domain);
      s.add(v.stage);
    });
    return { domains: [...d], stages: [...s] };
  }, [ventures]);

  const filtered = useMemo(() => {
    return (ventures ?? []).filter(
      (v) => (!activeDomain || v.domain === activeDomain) && (!activeStage || v.stage === activeStage)
    );
  }, [ventures, activeDomain, activeStage]);

  const setFilter = (key: FilterKey, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || next.get(key) === value) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };
  const clearAll = () => setParams(new URLSearchParams(), { replace: true });
  const hasFilters = Boolean(activeDomain || activeStage);

  return (
    <StudioPage
      title="Ventures · PlotArmour Studio"
      description="The connected index of PlotArmour Studio operating ventures — Convoke, Keystone, Verity, Candor, Battalion — with domain and stage."
      path="/ventures"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Ventures", href: "/ventures" },
      ]}
    >
      <section className="container-wide py-14 md:py-20">
        <p className="mono-label">Ecosystem</p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
          Operating ventures, connected as one system.
        </h1>
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-subtle">
          Five ventures moving through the Studio's venture-building pipeline, spanning talent,
          workforce, enterprise operations, consumer AI, and gaming. Each connects to the others as
          infrastructure, operations, or audience — not a static portfolio.
        </p>

        {/* Filter bar — URL-synced, clearable */}
        <div className="mt-10 flex flex-col gap-4 border-y border-[var(--hairline)] py-5">
          <FilterRow label="Domain" active={activeDomain} options={domains} onSelect={(v) => setFilter("domain", v)} />
          <FilterRow
            label="Stage"
            active={activeStage}
            options={stages}
            format={(s) => STAGE_LABEL[s as Venture["stage"]] ?? s}
            onSelect={(v) => setFilter("stage", v)}
          />
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
              {filtered.length} {filtered.length === 1 ? "venture" : "ventures"}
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
          {isLoading && <StateLoading rows={4} label="Loading ventures" />}
          {isError && <StateError onRetry={() => refetch()} />}
          {!isLoading && !isError && filtered.length === 0 && (
            <StateNoResults onClear={clearAll} />
          )}
          <div className="grid gap-3">
            {filtered.map((v) => (
              <VentureCard key={v.slug} venture={v} />
            ))}
          </div>
        </div>
      </section>
    </StudioPage>
  );
}

function FilterRow({
  label,
  active,
  options,
  onSelect,
  format,
}: {
  label: string;
  active: string;
  options: string[];
  onSelect: (value: string) => void;
  format?: (value: string) => string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 w-16 shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
        {label}
      </span>
      {options.map((opt) => {
        const on = active === opt;
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={on}
            onClick={() => onSelect(opt)}
            className={`rounded-md border px-3 py-1.5 text-[13px] transition-colors duration-fast ${
              on
                ? "border-ink bg-ink text-surface-0"
                : "border-[var(--hairline)] bg-surface-1 text-subtle hover:border-[var(--hairline-strong)] hover:text-ink"
            }`}
          >
            {format ? format(opt) : opt}
          </button>
        );
      })}
    </div>
  );
}

function VentureCard({ venture: v }: { venture: Venture }) {
  const statusLabel = AVAILABILITY_LABEL[v.availability] ?? v.status;
  return (
    <Link
      to={v.canonicalPath}
      className="group flex flex-col overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1 transition-colors duration-standard hover:border-[var(--hairline-strong)]"
    >
      <div className="relative aspect-[16/6] w-full overflow-hidden border-b border-[var(--hairline)] bg-surface-0 flex items-center justify-center">
        {v.slug === "candor" ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-1 to-surface-0">
            <img
              src={`/assets/logos/candor.png`}
              alt="Candor logo"
              className="h-8 w-auto opacity-75 group-hover:scale-[1.02] transition-transform duration-standard"
            />
          </div>
        ) : (
          <img
            src={`/assets/ventures/${v.slug}.png`}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="img-bw h-full w-full object-cover group-hover:scale-[1.02]"
          />
        )}
      </div>

      <div className="grid gap-5 p-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div>
        <div className="flex items-center gap-3">
          <span
            className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-[var(--hairline-strong)] bg-surface-0 font-mono text-xs font-semibold text-ink overflow-hidden"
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
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">{v.name}</h2>
            <p className="text-[13px] text-subtle">{v.domain}</p>
          </div>
        </div>
        <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-subtle">{v.thesis}</p>
      </div>

      <div className="flex flex-col justify-between gap-4 md:items-end md:text-right">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
            {STAGE_LABEL[v.stage]} · {statusLabel}
          </p>
          <p className="mt-2 max-w-[42ch] text-[13px] leading-relaxed text-subtle md:ml-auto">
            {v.systemRole}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm text-subtle transition-colors duration-fast group-hover:text-ink">
          Open venture
          <ArrowRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5" />
        </span>
      </div>
      </div>
    </Link>
  );
}
