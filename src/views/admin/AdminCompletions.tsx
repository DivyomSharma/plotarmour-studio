import { useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminTable, fmtDate, type Column } from "@/components/admin/AdminTable";
import { useAdminData } from "@/hooks/useAdminData";
import { listCompletions, approveCompletion, downloadCsv, type CompletionRecord } from "@/lib/admin";

export default function AdminCompletions() {
  const { data, loading, error, refetch } = useAdminData<CompletionRecord>(listCompletions);
  const [busy, setBusy] = useState<string | null>(null);

  const approve = async (id: string) => {
    setBusy(id);
    await approveCompletion(id);
    setBusy(null);
    refetch();
  };

  const columns: Column<CompletionRecord>[] = [
    {
      key: "intern",
      header: "Intern",
      render: (c) => (
        <div>
          <p className="font-medium text-ink">{c.full_name}</p>
          <p className="text-[12px] text-subtle">{c.email}</p>
          <p className="text-[12px] text-subtle">{c.position} · {c.department}</p>
        </div>
      ),
    },
    {
      key: "work",
      header: "Contribution",
      className: "max-w-[300px]",
      render: (c) => (
        <div className="text-[12px] leading-relaxed text-subtle">
          <p className="line-clamp-3 text-ink/80">{c.work_done}</p>
          {c.external_cert_url && (
            <a href={c.external_cert_url} target="_blank" rel="noopener noreferrer" className="text-research underline underline-offset-2">
              submitted proof
            </a>
          )}
        </div>
      ),
    },
    {
      key: "state",
      header: "State",
      render: (c) => (
        <div className="font-mono text-[11px] uppercase tracking-[0.08em]">
          <p className={c.curriculum_complete ? "text-engineering" : "text-subtle"}>
            {c.curriculum_complete ? "curriculum ✓" : "curriculum —"}
          </p>
          <p className={c.certificate_issued ? "text-engineering" : "text-operations"}>
            {c.certificate_issued ? "issued" : "pending"}
          </p>
        </div>
      ),
    },
    { key: "ref", header: "Reference", render: (c) => <span className="font-mono text-[12px] text-ink">{c.reference_no}</span> },
    {
      key: "action",
      header: "Action",
      render: (c) =>
        c.certificate_issued ? (
          <span className="text-[12px] text-subtle">Issued</span>
        ) : (
          <button
            type="button"
            disabled={busy === c.id}
            onClick={() => approve(c.id)}
            className="rounded-md border border-engineering/40 px-2 py-1 text-[12px] text-engineering transition-colors duration-fast hover:bg-engineering/10 disabled:opacity-50"
          >
            Approve & issue
          </button>
        ),
    },
  ];

  return (
    <AdminShell title="Completions">
      <AdminTable
        title="Completions"
        subtitle="Approving issues the certificate and emails it to the intern."
        columns={columns}
        rows={data}
        loading={loading}
        error={error}
        empty="No completion submissions yet."
        getKey={(c) => c.id}
        onExport={() =>
          downloadCsv("completions.csv", data, ["created_at", "reference_no", "full_name", "email", "position", "department", "start_date", "end_date", "curriculum_complete", "approved_by_admin", "certificate_issued"])
        }
      />
    </AdminShell>
  );
}
