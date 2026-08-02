import { AppLayout } from "@/components/app/AppLayout";
import { DASHBOARD_NAV } from "@/content/appNav";
import { LEARNING } from "@/content/workspace";

export default function DashboardLearning() {
  return (
    <AppLayout title="Learning · PlotArmour Studio" section="Builder workspace" nav={DASHBOARD_NAV}>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Learning</h1>
      <p className="mt-1 text-sm text-subtle">Progress is based on real completion events, not time on a page.</p>

      <div className="mt-6 rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
        <p className="mono-label">{LEARNING.track}</p>
        <h2 className="mt-2 font-display text-xl font-semibold text-ink">{LEARNING.module}</h2>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full rounded-full bg-research" style={{ width: `${LEARNING.progress * 100}%` }} />
        </div>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
          {Math.round(LEARNING.progress * 100)}% complete · Next: {LEARNING.nextAssignment}
        </p>
      </div>
    </AppLayout>
  );
}
