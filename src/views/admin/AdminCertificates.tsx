import { AppLayout } from "@/components/app/AppLayout";
import { ADMIN_NAV } from "@/content/appNav";
import { CERTIFICATES } from "@/content/workspace";

export default function AdminCertificates() {
  return (
    <AppLayout title="Certificates · PlotArmour Studio" section="Studio admin" nav={ADMIN_NAV}>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Certificates</h1>
      <p className="mt-1 text-sm text-subtle">
        Issuance, correction, and revocation are append-only audit events. Public verification exposes
        the minimum necessary.
      </p>

      <div className="mt-6 grid gap-3">
        {CERTIFICATES.map((c) => (
          <div key={c.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-ink">{c.name}</h2>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                Issued {new Date(c.issued).toLocaleDateString()} · {c.verifyId}
              </p>
            </div>
            <div className="flex gap-2">
              <span className="rounded-sm border border-[var(--hairline-strong)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Reissue</span>
              <span className="rounded-sm border border-journal/40 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-journal">Revoke</span>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
        Actions are illustrative — issuance requires an authorized role and is logged.
      </p>
    </AppLayout>
  );
}
