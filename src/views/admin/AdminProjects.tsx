import { AppLayout } from "@/components/app/AppLayout";
import { ADMIN_NAV } from "@/content/appNav";
import { ADMIN_PROJECTS } from "@/content/workspace";

export default function AdminProjects() {
  return (
    <AppLayout title="Projects · PlotArmour Studio" section="Studio admin" nav={ADMIN_NAV}>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Projects</h1>
      <p className="mt-1 text-sm text-subtle">Projects, memberships, milestones, and risk across the ventures.</p>

      <div className="mt-6 grid gap-3">
        {ADMIN_PROJECTS.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-ink">{p.name}</h2>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                {p.venture} · {p.members} members · {p.milestone}
              </p>
            </div>
            <span
              className={`rounded-sm px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] ${
                p.risk === "On track" ? "bg-engineering/15 text-engineering" : "bg-operations/15 text-operations"
              }`}
            >
              {p.risk}
            </span>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
