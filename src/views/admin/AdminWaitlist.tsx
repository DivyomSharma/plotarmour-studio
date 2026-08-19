import { AdminShell } from "@/components/admin/AdminShell";
import { AdminTable, fmtDate, type Column } from "@/components/admin/AdminTable";
import { useAdminData } from "@/hooks/useAdminData";
import { listWaitlist, downloadCsv, type WaitlistRecord } from "@/lib/admin";

export default function AdminWaitlist() {
  const { data, loading, error } = useAdminData<WaitlistRecord>(listWaitlist);

  const columns: Column<WaitlistRecord>[] = [
    {
      key: "person",
      header: "Registrant",
      render: (w) => (
        <div>
          <p className="font-medium text-ink">{w.name}</p>
          <p className="text-[12px] text-subtle">{w.email}</p>
        </div>
      ),
    },
    { key: "track", header: "Track", render: (w) => <span className="text-subtle">{w.track}</span> },
    { key: "stage", header: "Stage", render: (w) => <span className="text-subtle">{w.stage ?? "—"}</span> },
    {
      key: "work",
      header: "Something built",
      className: "max-w-[300px]",
      render: (w) => <p className="line-clamp-2 text-[12px] text-subtle">{w.work ?? "—"}</p>,
    },
    { key: "registered", header: "Registered", render: (w) => <span className="font-mono text-[12px] text-subtle">{fmtDate(w.created_at)}</span> },
  ];

  return (
    <AdminShell title="Waitlist">
      <AdminTable
        title="Fellowship waitlist"
        subtitle="Everyone who registered interest in the first fellowship cohort."
        columns={columns}
        rows={data}
        loading={loading}
        error={error}
        empty="No waitlist registrations yet."
        getKey={(w) => w.id}
        onExport={() => downloadCsv("waitlist.csv", data, ["created_at", "name", "email", "track", "stage", "work"])}
      />
    </AdminShell>
  );
}
