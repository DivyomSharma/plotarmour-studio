import { AdminShell } from "@/components/admin/AdminShell";
import { AdminTable, fmtDate, type Column } from "@/components/admin/AdminTable";
import { useAdminData } from "@/hooks/useAdminData";
import { listAgreements, downloadCsv, type AgreementRecord } from "@/lib/admin";

export default function AdminAgreements() {
  const { data, loading, error } = useAdminData<AgreementRecord>(listAgreements);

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
          downloadCsv("agreements.csv", data, ["created_at", "reference_no", "full_name", "email", "phone_number", "location", "position", "department", "start_date", "end_date", "work_mode", "signed_name", "signed_date"])
        }
      />
    </AdminShell>
  );
}
