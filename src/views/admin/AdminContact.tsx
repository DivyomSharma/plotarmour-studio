import { useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminTable, fmtDate, type Column } from "@/components/admin/AdminTable";
import { useAdminData } from "@/hooks/useAdminData";
import { listContact, setContactHandled, downloadCsv, type ContactRecord } from "@/lib/admin";

export default function AdminContact() {
  const { data, loading, error, refetch } = useAdminData<ContactRecord>(listContact);
  const [busy, setBusy] = useState<string | null>(null);

  const toggle = async (id: string, handled: boolean) => {
    setBusy(id);
    await setContactHandled(id, handled);
    setBusy(null);
    refetch();
  };

  const columns: Column<ContactRecord>[] = [
    {
      key: "from",
      header: "From",
      render: (c) => (
        <div>
          <p className="font-medium text-ink">{c.name}</p>
          <p className="text-[12px] text-subtle">{c.email}</p>
          <p className="text-[12px] text-subtle">{c.organization}{c.role ? ` · ${c.role}` : ""}</p>
        </div>
      ),
    },
    {
      key: "enquiry",
      header: "Enquiry",
      className: "max-w-[320px]",
      render: (c) => (
        <div className="text-[12px] leading-relaxed text-subtle">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-operations">{c.enquiry_type}{c.related_venture ? ` · ${c.related_venture}` : ""}</p>
          <p className="mt-1 line-clamp-3 text-ink/80">{c.problem}</p>
          {c.timeline && <p className="mt-1">Timeline: {c.timeline}</p>}
        </div>
      ),
    },
    { key: "received", header: "Received", render: (c) => <span className="font-mono text-[12px] text-subtle">{fmtDate(c.created_at)}</span> },
    {
      key: "action",
      header: "Status",
      render: (c) => (
        <button
          type="button"
          disabled={busy === c.id}
          onClick={() => toggle(c.id, !c.handled)}
          className={`rounded-md border px-2 py-1 text-[12px] transition-colors duration-fast disabled:opacity-50 ${
            c.handled
              ? "border-engineering/40 text-engineering hover:bg-engineering/10"
              : "border-[var(--hairline-strong)] text-subtle hover:text-ink"
          }`}
        >
          {c.handled ? "Handled ✓" : "Mark handled"}
        </button>
      ),
    },
  ];

  return (
    <AdminShell title="Contact">
      <AdminTable
        title="Venture & partnership enquiries"
        subtitle="Inbound from the contact form."
        columns={columns}
        rows={data}
        loading={loading}
        error={error}
        empty="No enquiries yet."
        getKey={(c) => c.id}
        onExport={() =>
          downloadCsv("contact.csv", data, ["created_at", "name", "email", "organization", "role", "enquiry_type", "related_venture", "problem", "timeline", "handled"])
        }
      />
    </AdminShell>
  );
}
