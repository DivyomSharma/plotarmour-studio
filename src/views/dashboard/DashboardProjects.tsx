import { AppLayout } from "@/components/app/AppLayout";
import { DASHBOARD_NAV } from "@/content/appNav";
import { NOW_ITEM, TASKS } from "@/content/workspace";

export default function DashboardProjects() {
  return (
    <AppLayout title="Projects · PlotArmour Studio" section="Builder workspace" nav={DASHBOARD_NAV}>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Projects</h1>
      <p className="mt-1 text-sm text-subtle">The work you're assigned to, with goal, milestone, and activity.</p>

      <div className="mt-6 rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
        <p className="mono-label">Assigned</p>
        <h2 className="mt-2 font-display text-xl font-semibold text-ink">{NOW_ITEM.project}</h2>
        <p className="mt-2 text-sm leading-relaxed text-subtle">
          Goal: ship a reliable inspections module for field teams, with offline sync and clear empty
          states. Current milestone: {NOW_ITEM.milestone}.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Stat label="Open tasks" value={String(TASKS.filter((t) => t.state !== "complete").length)} />
          <Stat label="In review" value={String(TASKS.filter((t) => t.state === "in review").length)} />
          <Stat label="Blocked" value={String(TASKS.filter((t) => t.state === "blocked").length)} />
        </div>
      </div>
    </AppLayout>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-[var(--hairline)] bg-surface-0 px-4 py-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold text-ink">{value}</p>
    </div>
  );
}
