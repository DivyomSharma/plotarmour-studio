import { useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminTable, fmtDate, type Column } from "@/components/admin/AdminTable";
import { useAdminData } from "@/hooks/useAdminData";
import {
  listAgreements,
  setAgreementDesignation,
  downloadCsv,
  type AgreementRecord,
  type AgreementDesignation,
} from "@/lib/admin";

const DESIGNATION_LABEL: Record<AgreementDesignation, string> = {
  junior_outreach_officer: "Junior Outreach Officer",
  senior_outreach_officer: "Senior Outreach Officer",
};

export default function AdminAgreements() {
  const { data, loading, error, refetch } = useAdminData<AgreementRecord>(listAgreements);
  const [busy, setBusy] = useState<string | null>(null);

  const setDesignation = async (id: string, value: string) => {
    setBusy(id);
    await setAgreementDesignation(id, (value || null) as AgreementDesignation | null);
    setBusy(null);
    refetch();
  };

  const columns: Column<AgreementRecord>[] = [
    {
      key: "intern",
      header: "Intern",
      render: (a) => (
        <div>
          <p className="font-medium text-ink">{a.full_name}</p>
          <p className="text-[12px] text-subtle">{a.email}</p>
          <p className="text-[12px] text-subtle">{a.phone_number}</p>
          <p className="text-[12px] text-subtle">{a.location}</p>
        </div>
      ),
    },
    {
      key: "role",
      header: "Position · Department",
      render: (a) => (
        <div className="text-[12px] text-subtle">
          <p className="text-ink/90">{a.position}</p>
          <p>{a.department}</p>
        </div>
      ),
    },
    {
      key: "term",
      header: "Term · Mode",
      render: (a) => (
        <div className="text-[12px] text-subtle">
          <p>{fmtDate(a.start_date)} – {fmtDate(a.end_date)}</p>
          <p>{a.work_mode}</p>
        </div>
      ),
    },
    { key: "ref", header: "Reference", render: (a) => <span className="font-mono text-[12px] text-ink">{a.reference_no}</span> },
    { key: "signed", header: "Signed", render: (a) => <span className="font-mono text-[12px] text-subtle">{fmtDate(a.signed_date)}</span> },
    {
      key: "designation",
      header: "Designation",
      render: (a) =>
        a.department === "Business Development" ? (
          <select
            value={a.internal_designation ?? ""}
            disabled={busy === a.id}
            onChange={(e) => setDesignation(a.id, e.target.value)}
            className="rounded-md border border-[var(--hairline-strong)] bg-surface-1 px-2 py-1 text-[12px] text-ink disabled:opacity-50"
          >
            <option value="">Unassigned</option>
            {Object.entries(DESIGNATION_LABEL).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        ) : (
          <span className="text-[12px] text-subtle">—</span>
        ),
    },
  ];

  return (
    <AdminShell title="Agreements">
      <AdminTable
        title="Signed agreements"
        subtitle="Read-only record of every signed internship agreement."
        columns={columns}
        rows={data}
        loading={loading}
        error={error}
        empty="No signed agreements yet."
        getKey={(a) => a.id}
        onExport={() =>
          downloadCsv("agreements.csv", data, ["created_at", "reference_no", "full_name", "email", "phone_number", "location", "position", "department", "start_date", "end_date", "work_mode", "signed_name", "signed_date", "internal_designation"])
        }
      />
    </AdminShell>
  );
}
