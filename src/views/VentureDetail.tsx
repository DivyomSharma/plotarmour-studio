import { type ReactNode } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { StateLoading, StateError, StateEmpty } from "@/components/states/States";
import { useVenture, useRelated, useUpdatesFor } from "@/hooks/useContent";
import {
  STAGE_LABEL,
  AVAILABILITY_LABEL,
  METHOD_STAGES,
  STUDIO_PLATFORM_STACK,
} from "@/content/studio";
import type { Venture } from "@/content/types";

const accentVar: Record<string, string> = {
  research: "var(--research)",
  engineering: "var(--engineering)",
  ai: "var(--ai)",
  experiments: "var(--experiments)",
  journal: "var(--journal)",
  operations: "var(--operations)",
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

export default function VentureDetail() {
  const { slug = "" } = useParams();
  const { data: venture, isLoading, isError, refetch } = useVenture(slug);

  const shell = (children: ReactNode, title = "Venture · PlotArmour Studio") => (
    <StudioPage
      title={title}
      description="A PlotArmour Studio venture profile — problem, system role, and updates."
      path={`/ventures/${slug}`}
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Ventures", href: "/ventures" },
        { label: venture?.name ?? slug, href: `/ventures/${slug}` },
      ]}
    >
      {children}
    </StudioPage>
  );

  if (isLoading) return shell(<div className="container-wide py-16"><StateLoading rows={3} /></div>);
  if (isError)
    return shell(<div className="container-wide py-16"><StateError onRetry={() => refetch()} /></div>);
  if (!venture)
    return shell(
      <div className="container-wide py-16">
        <StateEmpty
          title="Venture not found"
          body="This venture doesn't exist or isn't public yet. Browse the ventures index to find the operating companies in the ecosystem."
          action={{ label: "All ventures", href: "/ventures" }}
        />
      </div>
    );

  return shell(<VentureBody venture={venture} />, `${venture.name} · PlotArmour Studio`);
}

function VentureBody({ venture: v }: { venture: Venture }) {
  const { data: related } = useRelated(v.relatedContentIds);
  const { data: updates } = useUpdatesFor(v.id);
  const statusLabel = AVAILABILITY_LABEL[v.availability] ?? v.status;

  // Only sections with public material appear in the anchor nav (PRD §16.2).
  const sections = [
    { id: "overview", label: "Overview" },
    { id: "build", label: "Build" },
    { id: "problem", label: "Problem" },
    ...(updates && updates.length ? [{ id: "updates", label: "Updates" }] : []),
    ...(related && related.length ? [{ id: "documentation", label: "Related" }] : []),
  ];

  return (
    <>
      {/* Venture image — grayscale, colorizes on hover */}
      <div className="group border-b border-[var(--hairline)]">
        <div className="relative aspect-[16/6] w-full overflow-hidden bg-surface-0 md:aspect-[16/5] flex items-center justify-center">
          {v.slug === "candor" ? (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-1 to-surface-0 py-16">
              <img
                src={`/assets/logos/candor.png`}
                alt="Candor logo"
                className="h-16 w-auto opacity-75"
              />
            </div>
          ) : (
            <img
              src={`/assets/ventures/${v.slug}.png`}
              alt={`${v.name} — ${v.domain}`}
              loading="eager"
              className="img-bw h-full w-full object-cover"
            />
          )}
        </div>
      </div>

      {/* Identity hero */}
      <section className="container-wide border-b border-[var(--hairline)] py-12 md:py-16">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <span
              className="grid h-14 w-14 shrink-0 place-items-center rounded-md border border-[var(--hairline-strong)] bg-surface-1 font-mono text-sm font-semibold text-ink overflow-hidden"
              style={{ boxShadow: `inset 0 0 0 1px ${accentVar[v.accent]}33` }}
            >
              {["convoke", "keystone", "candor", "battalion"].includes(v.slug) ? (
                <img
                  src={`/assets/logos/${v.slug}.png`}
                  alt={`${v.name} logo`}
                  className="h-full w-full object-contain p-2"
                />
              ) : (
                v.mark
              )}
            </span>
            <div>
              <p className="mono-label">{v.domain}</p>
              <h1 className="mt-1 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
                {v.name}
              </h1>
            </div>
          </div>
          {v.externalUrl && (
            <a
              href={v.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-button studio-button-secondary"
            >
              Visit product <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
        <p className="mt-6 max-w-[68ch] text-lg leading-relaxed text-subtle">{v.thesis}</p>

        {/* Metadata row */}
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          <Meta label="Stage">{STAGE_LABEL[v.stage]}</Meta>
          <Meta label="Status">{statusLabel}</Meta>
          <Meta label="Owner">PlotArmour Studio</Meta>
          <Meta label="Updated">{formatDate(v.updatedAt)}</Meta>
        </dl>
      </section>

      {/* Anchor nav */}
      <nav aria-label="On this page" className="sticky top-[64px] z-20 border-b border-[var(--hairline)] bg-surface-0/85 backdrop-blur-xl">
        <div className="container-wide flex gap-1 overflow-x-auto py-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="whitespace-nowrap rounded-md px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle transition-colors duration-fast hover:bg-surface-1 hover:text-ink"
            >
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="container-wide py-12 md:py-16">
        {/* Overview */}
        <Block id="overview" title="Overview">
          <p className="max-w-[68ch] text-base leading-relaxed text-ink">{v.systemRole}</p>
          <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-subtle">
            Availability: {statusLabel}. This venture is in active development within the Studio; no
            public traction or customer figures are claimed.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {v.focus.map((f) => (
              <li
                key={f}
                className="rounded-md border border-[var(--hairline)] bg-surface-1 px-3 py-1.5 text-[13px] text-subtle"
              >
                {f}
              </li>
            ))}
          </ul>
        </Block>

        {/* Build — where the venture actually is, and what it is built on */}
        <Block id="build" title="Build">
          <PhaseRail current={v.currentPhase} />

          <div className="mt-10">
            <p className="mono-label">
              {v.stack?.length ? "Built with" : "Studio platform standard"}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {(v.stack?.length ? v.stack : STUDIO_PLATFORM_STACK).map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-[var(--hairline)] bg-surface-1 px-3 py-1.5 font-mono text-[12px] text-subtle"
                >
                  {tech}
                </li>
              ))}
            </ul>
            {!v.stack?.length && (
              <p className="mt-3 max-w-[68ch] text-[13px] leading-relaxed text-subtle">
                What the Studio's own platform is built on. {v.name}'s venture-specific stack
                publishes when the product opens — we don't list technology a venture hasn't shipped.
              </p>
            )}
          </div>
        </Block>

        {/* Problem */}
        <Block id="problem" title="Problem">
          <p className="max-w-[68ch] text-base leading-relaxed text-ink">{v.problemStatement}</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
            Framed as a hypothesis — validated through Studio research.
          </p>
        </Block>

        {/* Updates */}
        {updates && updates.length > 0 && (
          <Block id="updates" title="Updates">
            <ol className="space-y-3">
              {updates.map((u) => (
                <li key={u.id} className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-4">
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                    <span>{formatDate(u.date)}</span>
                    <span>v{u.version}</span>
                  </div>
                  <p className="mt-2 text-sm text-ink">{u.summary}</p>
                </li>
              ))}
            </ol>
          </Block>
        )}

        {/* Related */}
        {related && related.length > 0 && (
          <Block id="documentation" title="Related">
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={r.canonicalPath}
                  className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-4 transition-colors duration-fast hover:border-[var(--hairline-strong)]"
                >
                  <p className="mono-label">{r.kind}</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {"name" in r ? r.name : r.title}
                  </p>
                </Link>
              ))}
            </div>
          </Block>
        )}
      </div>
    </>
  );
}

/**
 * The seven-stage method with the venture's current phase marked. Every stage
 * stays visible — the point is that a venture is somewhere specific on a known
 * path, including the stages it has not reached.
 */
function PhaseRail({ current }: { current: number }) {
  const stage = METHOD_STAGES.find((s) => s.index === current);

  return (
    <div>
      <p className="mono-label">Current phase</p>
      <p className="mt-2 text-base text-ink">
        {current} of {METHOD_STAGES.length} · {stage?.name}
        {stage && <span className="text-subtle"> — gate: {stage.gate} ({stage.owner})</span>}
      </p>

      <ol className="mt-5 grid grid-cols-7 gap-1.5">
        {METHOD_STAGES.map((s) => {
          const done = s.index < current;
          const active = s.index === current;
          return (
            <li key={s.index} className="min-w-0">
              <div
                aria-hidden="true"
                className={`h-1 rounded-full ${
                  active ? "bg-ink" : done ? "bg-[var(--hairline-strong)]" : "bg-surface-2"
                }`}
              />
              <p
                className={`mt-2 truncate font-mono text-[10px] uppercase tracking-[0.06em] ${
                  active ? "text-ink" : "text-subtle"
                }`}
                title={s.name}
              >
                {s.name}
              </p>
            </li>
          );
        })}
      </ol>
      {stage && (
        <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-subtle">
          <span className="text-ink">{stage.question}</span> Working toward: {stage.outputs}
        </p>
      )}
    </div>
  );
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="mono-label">{label}</dt>
      <dd className="mt-1 text-sm text-ink">{children}</dd>
    </div>
  );
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-32 border-b border-[var(--hairline)] py-10 first:pt-0 last:border-0">
      <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
