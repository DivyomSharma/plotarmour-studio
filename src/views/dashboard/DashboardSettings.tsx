import { useState } from "react";
import { AppLayout } from "@/components/app/AppLayout";
import { DASHBOARD_NAV } from "@/content/appNav";

export default function DashboardSettings() {
  const [prefs, setPrefs] = useState({ actionRequired: true, learning: true, announcements: false });
  const toggle = (k: keyof typeof prefs) => setPrefs((p) => ({ ...p, [k]: !p[k] }));

  const rows: { key: keyof typeof prefs; label: string; locked?: boolean }[] = [
    { key: "actionRequired", label: "Action-required notices", locked: true },
    { key: "learning", label: "Learning updates" },
    { key: "announcements", label: "General announcements" },
  ];

  return (
    <AppLayout title="Settings · PlotArmour Studio" section="Builder workspace" nav={DASHBOARD_NAV}>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Settings</h1>
      <p className="mt-1 text-sm text-subtle">Notification preferences. Critical policy and access notices cannot be disabled.</p>

      <div className="mt-6 divide-y divide-[var(--hairline)] rounded-lg border border-[var(--hairline)] bg-surface-1">
        {rows.map((r) => (
          <div key={r.key} className="flex items-center justify-between gap-4 px-5 py-4">
            <div>
              <p className="text-sm text-ink">{r.label}</p>
              {r.locked && <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Required · cannot be disabled</p>}
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={prefs[r.key]}
              aria-label={r.label}
              disabled={r.locked}
              onClick={() => !r.locked && toggle(r.key)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-fast disabled:opacity-50 ${
                prefs[r.key] ? "bg-engineering" : "bg-surface-2"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-ink transition-transform duration-fast ${
                  prefs[r.key] ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
