import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AppLayout } from "@/components/app/AppLayout";
import { DASHBOARD_NAV } from "@/content/appNav";
import { NOW_ITEM, NEEDS_ACTION, LEARNING, ANNOUNCEMENTS } from "@/content/workspace";

const formatDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });

export default function DashboardHome() {
  return (
    <AppLayout title="Dashboard · PlotArmour Studio" section="Builder workspace" nav={DASHBOARD_NAV}>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Your workspace</h1>
      <p className="mt-1 text-sm text-subtle">What you're doing now, what needs action, and what's next.</p>

      <div className="mt-8 grid gap-3 lg:grid-cols-2">
        {/* Now */}
        <Region title="Now">
          <p className="text-sm text-subtle">{NOW_ITEM.project}</p>
          <p className="mt-2 font-display text-lg font-semibold text-ink">{NOW_ITEM.milestone}</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
            Due {formatDate(NOW_ITEM.due)} · {NOW_ITEM.owner}
          </p>
        </Region>

        {/* Needs action */}
        <Region title="Needs action">
          <ul className="space-y-2">
            {NEEDS_ACTION.map((n) => (
              <li key={n.id}>
                <Link to={n.href} className="flex items-center gap-2 rounded-md border border-[var(--hairline)] bg-surface-0 px-3 py-2.5 text-sm text-ink transition-colors duration-fast hover:border-[var(--hairline-strong)]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-experiments" />
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </Region>

        {/* Learning */}
        <Region title="Learning">
          <p className="text-sm text-subtle">{LEARNING.track}</p>
          <p className="mt-1 font-display text-lg font-semibold text-ink">{LEARNING.module}</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-research" style={{ width: `${LEARNING.progress * 100}%` }} />
          </div>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
            Next: {LEARNING.nextAssignment}
          </p>
        </Region>

        {/* Updates */}
        <Region title="Updates">
          <ul className="space-y-2">
            {ANNOUNCEMENTS.map((a) => (
              <li key={a.id} className="rounded-md border border-[var(--hairline)] bg-surface-0 px-3 py-2.5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">
                  <span>{a.kind}</span>
                  <span>{formatDate(a.date)}</span>
                </div>
                <p className="mt-1 text-sm text-ink">{a.title}</p>
              </li>
            ))}
          </ul>
        </Region>
      </div>
    </AppLayout>
  );
}

function Region({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
      <h2 className="mono-label mb-3">{title}</h2>
      {children}
    </section>
  );
}
