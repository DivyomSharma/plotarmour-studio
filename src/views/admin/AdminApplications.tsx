import { useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminTable, fmtDate, type Column } from "@/components/admin/AdminTable";
import { useAdminData } from "@/hooks/useAdminData";
import {
  listApplications,
  setApplicationStatus,
  downloadCsv,
  type ApplicationRecord,
  type ApplicationStatus,
} from "@/lib/admin";

const STATES: (ApplicationStatus | "all")[] = ["all", "new", "reviewing", "offered", "rejected"];

const STATE_TONE: Record<ApplicationStatus, string> = {
  new: "text-subtle",
  reviewing: "text-operations",
  offered: "text-engineering",
  rejected: "text-journal",
};

export default function AdminApplications() {
  const { data, loading, error, refetch } = useAdminData<ApplicationRecord>(listApplications);
  const [filter, setFilter] = useState<ApplicationStatus | "all">("all");
  const [busy, setBusy] = useState<string | null>(null);

  const rows = data.filter((a) => filter === "all" || a.status === filter);

  const act = async (id: string, status: ApplicationStatus) => {
    setBusy(id);
    await setApplicationStatus(id, status);
    setBusy(null);
    refetch();
  };

  const columns: Column<ApplicationRecord>[] = [
    {
      key: "applicant",
      header: "Applicant",
      render: (a) => (
        <div>
          <p className="font-medium text-ink">{a.name}</p>
          <p className="text-[12px] text-subtle">{a.email}</p>
          {a.phone_number && <p className="text-[12px] text-subtle">{a.phone_number}</p>}
          {a.portfolio && (
            <a href={a.portfolio} target="_blank" rel="noopener noreferrer" className="text-[12px] text-research underline underline-offset-2">
              portfolio
            </a>
          )}
        </div>
      ),
    },
    { key: "track", header: "Track", render: (a) => <span className="text-subtle">{a.track}</span> },
    {
      key: "detail",
      header: "Experience · Availability",
      className: "max-w-[280px]",
      render: (a) => (
        <div className="text-[12px] leading-relaxed text-subtle">
          <p className="line-clamp-3 text-ink/80">{a.experience}</p>
          <p className="mt-1">{a.timeline}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (a) => (
        <span className={`font-mono text-[11px] uppercase tracking-[0.08em] ${STATE_TONE[a.status]}`}>{a.status}</span>
      ),
    },
    { key: "submitted", header: "Submitted", render: (a) => <span className="font-mono text-[12px] text-subtle">{fmtDate(a.created_at)}</span> },
    {
      key: "actions",
      header: "Actions",
      render: (a) => (
        <div className="flex flex-wrap gap-1.5">
          {a.status !== "reviewing" && a.status !== "offered" && (
            <ActionButton disabled={busy === a.id} onClick={() => act(a.id, "reviewing")}>Review</ActionButton>
          )}
          {a.status !== "offered" && (
            <ActionButton primary disabled={busy === a.id} onClick={() => act(a.id, "offered")}>Approve</ActionButton>
          )}
          {a.status !== "rejected" && (
            <ActionButton danger disabled={busy === a.id} onClick={() => act(a.id, "rejected")}>Reject</ActionButton>
          )}
        </div>
      ),
    },
  ];

  return (
    <AdminShell title="Applications">
      <AdminTable
        title="Applications"
        subtitle="Approving sets status to offered, which emails the candidate their agreement link."
        columns={columns}
        rows={rows}
        loading={loading}
        error={error}
        empty="No applications yet."
        getKey={(a) => a.id}
        onExport={() =>
          downloadCsv("applications.csv", rows, ["created_at", "name", "email", "track", "timeline", "status", "consent"])
        }
        toolbar={
          <div className="flex flex-wrap gap-1.5">
            {STATES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={filter === s}
                onClick={() => setFilter(s)}
                className={`rounded-md border px-2.5 py-1 text-[12px] capitalize transition-colors duration-fast ${
                  filter === s ? "border-ink bg-ink text-surface-0" : "border-[var(--hairline)] bg-surface-1 text-subtle hover:text-ink"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        }
      />
    </AdminShell>
  );
}

function ActionButton({
  children, onClick, disabled, primary, danger,
}: {
  children: React.ReactNode; onClick: () => void; disabled?: boolean; primary?: boolean; danger?: boolean;
}) {
  const tone = primary
    ? "border-engineering/40 text-engineering hover:bg-engineering/10"
    : danger
      ? "border-journal/40 text-journal hover:bg-journal/10"
      : "border-[var(--hairline-strong)] text-subtle hover:text-ink";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-md border px-2 py-1 text-[12px] transition-colors duration-fast disabled:opacity-50 ${tone}`}
    >
      {children}
    </button>
  );
}
