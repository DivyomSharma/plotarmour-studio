import { AdminShell } from "@/components/admin/AdminShell";
import { AdminTable, fmtDate, type Column } from "@/components/admin/AdminTable";
import { useAdminData } from "@/hooks/useAdminData";
import { listSubscribers, downloadCsv, type SubscriberRecord } from "@/lib/admin";

export default function AdminSubscribers() {
  const { data, loading, error } = useAdminData<SubscriberRecord>(listSubscribers);

  const columns: Column<SubscriberRecord>[] = [
    { key: "email", header: "Email", render: (s) => <span className="text-ink">{s.email}</span> },
    { key: "joined", header: "Subscribed", render: (s) => <span className="font-mono text-[12px] text-subtle">{fmtDate(s.created_at)}</span> },
  ];

  return (
    <AdminShell title="Subscribers">
      <AdminTable
        title="Newsletter subscribers"
        subtitle="Everyone subscribed via the footer form."
        columns={columns}
        rows={data}
        loading={loading}
        error={error}
        empty="No subscribers yet."
        getKey={(s) => s.id}
        onExport={() => downloadCsv("subscribers.csv", data, ["created_at", "email"])}
      />
    </AdminShell>
  );
}
