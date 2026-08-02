import { AppLayout } from "@/components/app/AppLayout";
import { DASHBOARD_NAV } from "@/content/appNav";
import { TASKS, TASK_STATE_TONE } from "@/content/workspace";

const formatDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });

export default function DashboardTasks() {
  return (
    <AppLayout title="Tasks · PlotArmour Studio" section="Builder workspace" nav={DASHBOARD_NAV}>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Tasks</h1>
      <p className="mt-1 text-sm text-subtle">
        State transitions are controlled — e.g. moving to “in review” requires evidence and the
        acceptance criteria addressed.
      </p>

      <div className="mt-6 overflow-x-auto rounded-lg border border-[var(--hairline)]">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-[var(--hairline)] text-left font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">
              <th className="px-4 py-3 font-normal">Task</th>
              <th className="px-4 py-3 font-normal">State</th>
              <th className="px-4 py-3 font-normal">Priority</th>
              <th className="px-4 py-3 font-normal">Due</th>
            </tr>
          </thead>
          <tbody>
            {TASKS.map((t) => (
              <tr key={t.id} className="border-b border-[var(--hairline)] last:border-0">
                <td className="px-4 py-3">
                  <p className="text-ink">{t.title}</p>
                  <p className="text-[12px] text-subtle">{t.project}</p>
                </td>
                <td className="px-4 py-3">
                  <span className={`font-mono text-[11px] uppercase tracking-[0.08em] ${TASK_STATE_TONE[t.state]}`}>
                    {t.state}
                  </span>
                </td>
                <td className="px-4 py-3 capitalize text-subtle">{t.priority}</td>
                <td className="px-4 py-3 font-mono text-[12px] text-subtle">{formatDate(t.due)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
        Valid states: not started · in progress · blocked · in review · changes requested · complete · cancelled
      </p>
    </AppLayout>
  );
}
