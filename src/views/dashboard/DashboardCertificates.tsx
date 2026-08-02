import { AppLayout } from "@/components/app/AppLayout";
import { DASHBOARD_NAV } from "@/content/appNav";
import { CERTIFICATES } from "@/content/workspace";
import { StateEmpty } from "@/components/states/States";

export default function DashboardCertificates() {
  return (
    <AppLayout title="Certificates · PlotArmour Studio" section="Builder workspace" nav={DASHBOARD_NAV}>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Certificates</h1>
      <p className="mt-1 text-sm text-subtle">Issued only after all requirements are met and an authorized role approves.</p>

      <div className="mt-6">
        {CERTIFICATES.length === 0 ? (
          <StateEmpty body="No certificates yet. Complete a track's requirements to earn a verifiable certificate." />
        ) : (
          <ul className="grid gap-3">
            {CERTIFICATES.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
                <div>
                  <h2 className="font-display text-lg font-semibold text-ink">{c.name}</h2>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                    Issued {new Date(c.issued).toLocaleDateString()} · Verify ID {c.verifyId}
                  </p>
                </div>
                <span className="rounded-sm bg-engineering/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-engineering">
                  Verified
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AppLayout>
  );
}
