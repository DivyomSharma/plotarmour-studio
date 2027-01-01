import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { StateLoading, StateError, StateNoResults } from "@/components/states/States";
import { useVentures } from "@/hooks/useContent";
import { STAGE_LABEL, AVAILABILITY_LABEL, VENTURE_PIPELINE } from "@/content/studio";
import { VENTURE_COVERS } from "@/content/ventureCovers";
import type { Venture } from "@/content/types";
import { accentVar } from "@/lib/utils";

const stageIndex = (stage: Venture["stage"]) => VENTURE_PIPELINE.findIndex((s) => s.id === stage);

/**
 * Ventures index. The portfolio's real shape is a pipeline, so ventures are
 * grouped by stage (most advanced first) and each row states its position in
 * words and as a six-segment bar. Domain filter stays URL-synced.
 */
export default function Ventures() {
  const { data: ventures, isLoading, isError, refetch } = useVentures();
  const [params, setParams] = useSearchParams();
  const activeDomain = params.get("domain") ?? "";

  const domainCounts = useMemo(() => {
    const m = new Map<string, number>();
    (ventures ?? []).forEach((v) => m.set(v.domain, (m.get(v.domain) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [ventures]);

  const lanes = useMemo(() => {
    const list = (ventures ?? []).filter((v) => !activeDomain || v.domain === activeDomain);
    return [...VENTURE_PIPELINE]
      .reverse()
      .map((stage) => ({ stage, items: list.filter((v) => v.stage === stage.id) }))
      .filter((lane) => lane.items.length > 0);
  }, [ventures, activeDomain]);

  const total = ventures?.length ?? 0;
  const shown = lanes.reduce((n, l) => n + l.items.length, 0);

  const setDomain = (value: string) => {
    const next = new URLSearchParams(params);
    if (!value || next.get("domain") === value) next.delete("domain");
    else next.set("domain", value);
    setParams(next, { replace: true });
  };

  return (
    <StudioPage
      title="Ventures · PlotArmour"
      description="PlotArmour’s ecosystem: current service offerings, developing products and exploratory initiatives."
      path="/ventures"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Ventures", href: "/ventures" },
      ]}
    >
      <section className="container-wide pb-10 pt-14 md:pb-14 md:pt-20">
        <h1 className="max-w-4xl font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
          One ecosystem, different stages of readiness.
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-subtle">
          Enterprise software, talent, consumer AI, games, social impact and sales automation. Some are operating, some are being
          built, some are still research. They are listed by how far they have come.
        </p>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {[{name:"Studio",href:"/services",detail:"Scoped technology and creative services"},{name:"Merch",href:"/store",detail:"Bulk apparel and merchandise enquiries"},{name:"Store",href:"/launch-a-store",detail:"Managed commerce and storefront enquiries"}].map((offer) => (
            <Link key={offer.href} to={offer.href} className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5 hover:border-[var(--hairline-strong)]">
              <h2 className="font-display text-lg font-semibold text-ink">{offer.name}</h2><p className="mt-2 text-sm text-subtle">{offer.detail}</p>
            </Link>
          ))}
        </div>
        <h2 className="mt-12 font-display text-2xl font-semibold text-ink">Developing and exploratory initiatives</h2>
        {/* Pipeline overview: where the portfolio sits, at a glance */}
        {total > 0 && (
          <ol className="mt-12 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-[var(--hairline)] md:grid-cols-6">
            {VENTURE_PIPELINE.map((s, i) => {
              const here = (ventures ?? []).filter((v) => v.stage === s.id);
              return (
                <li key={s.id} className="bg-surface-1 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                    <span className="block tabular-nums text-subtle/60">0{i + 1}</span>
                    {s.label}
                  </p>
                  <p className={`mt-2 font-display text-3xl font-semibold tabular-nums ${here.length ? "text-ink" : "text-subtle/40"}`}>
                    {here.length}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1" aria-hidden="true">
                    {here.map((v) => (
                      <span key={v.slug} className="h-1.5 w-4 rounded-full" style={{ background: accentVar[v.accent] }} />
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        {/* Domain filter with counts */}
        <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by domain">
          <FilterChip on={!activeDomain} onClick={() => setDomain("")} label="All" count={total} />
          {domainCounts.map(([d, n]) => (
            <FilterChip key={d} on={activeDomain === d} onClick={() => setDomain(d)} label={d} count={n} />
          ))}
        </div>
        {activeDomain && (
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle" aria-live="polite">
            Showing {shown} of {total}
          </p>
        )}
      </section>

      <section className="container-wide pb-24">
        {isLoading && <StateLoading rows={4} label="Loading ventures" />}
        {isError && <StateError onRetry={() => refetch()} />}
        {!isLoading && !isError && shown === 0 && <StateNoResults onClear={() => setDomain("")} />}

        {lanes.map((lane) => (
          <div key={lane.stage.id} className="border-t border-[var(--hairline-strong)] pt-6 [&+&]:mt-16">
            <h2 className="flex items-baseline gap-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
              {lane.stage.label}
              <span className="font-mono text-xs font-normal uppercase tracking-[0.12em] text-subtle">
                Stage {stageIndex(lane.stage.id) + 1} of {VENTURE_PIPELINE.length} · {lane.items.length}
              </span>
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {lane.items.map((v) => (
                <VentureCard key={v.slug} venture={v} />
              ))}
            </div>
          </div>
        ))}
      </section>
    </StudioPage>
  );
}

function FilterChip({ on, onClick, label, count }: { on: boolean; onClick: () => void; label: string; count: number }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors duration-fast ${
        on
          ? "border-ink bg-ink text-surface-0"
          : "border-[var(--hairline)] bg-surface-1 text-subtle hover:border-[var(--hairline-strong)] hover:text-ink"
      }`}
    >
      {label}
      <span className={`font-mono text-[11px] tabular-nums ${on ? "text-surface-0/70" : "text-subtle/70"}`}>{count}</span>
    </button>
  );
}

function VentureCard({ venture: v }: { venture: Venture }) {
  const cover = VENTURE_COVERS[v.slug];
  const idx = stageIndex(v.stage);
  const status = AVAILABILITY_LABEL[v.availability] ?? v.status;
  return (
    <Link
      to={v.canonicalPath}
      className="group flex flex-col overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1 transition-colors duration-standard hover:border-[var(--hairline-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-surface-0">
        {cover ? (
          <img
            src={cover.src}
            alt={cover.alt}
            width={1600}
            height={1067}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="grid h-full place-items-center font-display text-5xl font-semibold text-subtle/40">{v.mark}</div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink backdrop-blur-sm">
          {status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{v.name}</h3>
          <span className="text-right text-[13px] text-subtle">{v.domain}</span>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-subtle">{v.thesis}</p>

        <div className="mt-auto pt-6">
          <div className="flex gap-1" aria-hidden="true">
            {VENTURE_PIPELINE.map((s, i) => (
              <span
                key={s.id}
                className="h-1 flex-1 rounded-full"
                style={{ background: i <= idx ? accentVar[v.accent] : "var(--hairline-strong)" }}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between text-[13px] text-subtle">
            <span>
              Stage {idx + 1} of {VENTURE_PIPELINE.length}: {STAGE_LABEL[v.stage]}
            </span>
            <span className="inline-flex items-center gap-1.5 transition-colors duration-fast group-hover:text-ink">
              Open
              <ArrowRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
