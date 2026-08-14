import { useState, useEffect } from "react";
import { AppLayout } from "@/components/app/AppLayout";
import { ADMIN_NAV } from "@/content/appNav";
import { getAllCompletions, updateCompletionApproval, type InternshipCompletionRow } from "@/lib/supabase";
import { Check, ShieldAlert, Award, ExternalLink, RefreshCw } from "lucide-react";

export default function AdminCertificates() {
  const [completions, setCompletions] = useState<InternshipCompletionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [approvingId, setApprovingId] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    const { data, error } = await getAllCompletions();
    setLoading(false);
    if (!error && data) {
      setCompletions(data);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleApprove = async (id: string) => {
    setApprovingId(id);
    const { error } = await updateCompletionApproval(id, true);
    setApprovingId(null);
    if (!error) {
      loadData();
    }
  };

  const pendingRequests = completions.filter((c) => !c.approved_by_admin);
  const approvedRequests = completions.filter((c) => c.approved_by_admin);

  return (
    <AppLayout title="Certificates · PlotArmour Studio" section="Studio admin" nav={ADMIN_NAV}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Completion Approvals</h1>
          <p className="mt-1 text-sm text-subtle">
            Authorize completed curriculum records and dispatch signed certificates.
          </p>
        </div>
        <button
          onClick={loadData}
          className="studio-button studio-button-secondary inline-flex gap-1.5 items-center px-3 py-1.5"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      {loading ? (
        <p className="mt-8 text-sm text-subtle font-mono">Querying database records…</p>
      ) : (
        <div className="mt-8 space-y-10">
          {/* Section 1: Pending Approvals */}
          <section>
            <h2 className="mono-label mb-4 text-ink flex items-center gap-1.5">
              <span>Awaiting Review</span>
              <span className="rounded-full bg-operations/20 px-2 py-0.5 font-mono text-[10px] text-operations">
                {pendingRequests.length}
              </span>
            </h2>

            {pendingRequests.length === 0 ? (
              <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 text-center text-sm text-subtle">
                No pending completion requests to review.
              </div>
            ) : (
              <div className="grid gap-5">
                {pendingRequests.map((c) => (
                  <div key={c.id} className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-base font-semibold text-ink">{c.full_name}</h3>
                        <p className="text-[12px] text-subtle font-mono mt-0.5">
                          {c.email} · {c.position} ({c.department})
                        </p>
                        <p className="text-[12px] text-subtle mt-0.5">
                          Tenure: {c.start_date} to {c.end_date}
                        </p>
                      </div>

                      <button
                        onClick={() => c.id && handleApprove(c.id)}
                        disabled={approvingId === c.id}
                        className="studio-button studio-button-primary"
                      >
                        {approvingId === c.id ? "Approving…" : "Approve & Dispatch"}
                      </button>
                    </div>

                    <div className="border-t border-[var(--hairline)] pt-3.5 grid gap-4 text-[13px] text-subtle leading-relaxed">
                      <div>
                        <strong className="text-ink text-[12px] block mb-1">Work Done:</strong>
                        <p className="bg-surface-0 p-3 rounded border border-[var(--hairline)]">{c.work_done}</p>
                      </div>
                      <div>
                        <strong className="text-ink text-[12px] block mb-1">Key Contributions:</strong>
                        <p className="bg-surface-0 p-3 rounded border border-[var(--hairline)]">{c.contributions}</p>
                      </div>
                      <div>
                        <strong className="text-ink text-[12px] block mb-1">Skills & Tools Learned:</strong>
                        <p className="font-mono bg-surface-0 p-2.5 rounded border border-[var(--hairline)]">{c.skills_learned}</p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] pt-3">
                        <a
                          href={c.external_cert_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-research hover:underline inline-flex items-center gap-1 font-mono text-[12px]"
                        >
                          Verify External Cert Link <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <span className="font-mono text-[11px] text-engineering font-semibold bg-engineering/10 px-2 py-0.5 rounded">
                          Curriculum Completed
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Section 2: Approved / Issued Certificates */}
          <section>
            <h2 className="mono-label mb-4 text-ink flex items-center gap-1.5">
              <span>Dispatched Records</span>
              <span className="rounded-full bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-subtle">
                {approvedRequests.length}
              </span>
            </h2>

            {approvedRequests.length === 0 ? (
              <div className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 text-center text-sm text-subtle">
                No issued certificates on record yet.
              </div>
            ) : (
              <div className="grid gap-3">
                {approvedRequests.map((c) => (
                  <div key={c.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-ink">{c.full_name}</h3>
                      <p className="text-[11px] font-mono text-subtle mt-0.5">
                        Ref: {c.reference_no} · {c.position} · Approved
                      </p>
                    </div>
                    <span className="rounded-sm bg-engineering/10 border border-engineering/20 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-engineering flex items-center gap-1.5 font-semibold">
                      <Check className="h-3.5 w-3.5" /> Dispatched
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </AppLayout>
  );
}
