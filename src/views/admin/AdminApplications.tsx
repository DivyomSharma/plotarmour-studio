import { useState } from "react";
import { AppLayout } from "@/components/app/AppLayout";
import { ADMIN_NAV } from "@/content/appNav";
import { APPLICATIONS, type ApplicationState } from "@/content/workspace";

const STATE_TONE: Record<ApplicationState, string> = {
  submitted: "text-subtle",
  "under review": "text-operations",
  interview: "text-research",
  accepted: "text-engineering",
  rejected: "text-journal",
};

const STATES: (ApplicationState | "all")[] = ["all", "submitted", "under review", "interview", "accepted", "rejected"];

export default function AdminApplications() {
  const [filter, setFilter] = useState<ApplicationState | "all">("all");
  const rows = APPLICATIONS.filter((a) => filter === "all" || a.state === filter);

  return (
    <AppLayout title="Applications · PlotArmour Studio" section="Studio admin" nav={ADMIN_NAV}>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Applications</h1>
      <p className="mt-1 text-sm text-subtle">
        Every decision records the decision-maker, date, rationale category, and applicant message.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {STATES.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
            className={`rounded-md border px-3 py-1.5 text-[13px] capitalize transition-colors duration-fast ${
              filter === s ? "border-ink bg-ink text-surface-0" : "border-[var(--hairline)] bg-surface-1 text-subtle hover:text-ink"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-[var(--hairline)]">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-[var(--hairline)] text-left font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">
              <th className="px-4 py-3 font-normal">Applicant</th>
              <th className="px-4 py-3 font-normal">Track</th>
              <th className="px-4 py-3 font-normal">State</th>
              <th className="px-4 py-3 font-normal">Submitted</th>
              <th className="px-4 py-3 font-normal">Consent</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id} className="border-b border-[var(--hairline)] last:border-0">
                <td className="px-4 py-3 text-ink">{a.name}</td>
                <td className="px-4 py-3 text-subtle">{a.track}</td>
                <td className="px-4 py-3">
                  <span className={`font-mono text-[11px] uppercase tracking-[0.08em] ${STATE_TONE[a.state]}`}>{a.state}</span>
                </td>
                <td className="px-4 py-3 font-mono text-[12px] text-subtle">{new Date(a.submitted).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-engineering">{a.consent ? "yes" : "no"}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
