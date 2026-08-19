import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminData } from "@/hooks/useAdminData";
import {
  listApplications,
  listAgreements,
  listCompletions,
  listWaitlist,
  listContact,
  listSubscribers,
  type ApplicationRecord,
  type AgreementRecord,
  type CompletionRecord,
  type WaitlistRecord,
  type ContactRecord,
  type SubscriberRecord,
} from "@/lib/admin";

export default function AdminHome() {
  const apps = useAdminData<ApplicationRecord>(listApplications);
  const agreements = useAdminData<AgreementRecord>(listAgreements);
  const completions = useAdminData<CompletionRecord>(listCompletions);
  const waitlist = useAdminData<WaitlistRecord>(listWaitlist);
  const contact = useAdminData<ContactRecord>(listContact);
  const subscribers = useAdminData<SubscriberRecord>(listSubscribers);

  const anyError = apps.error ?? agreements.error ?? completions.error ?? contact.error;

  const pendingApps = apps.data.filter((a) => a.status === "new").length;
  const pendingCompletions = completions.data.filter((c) => !c.certificate_issued).length;
  const unhandledContact = contact.data.filter((c) => !c.handled).length;

  const cards = [
    { label: "Applications", href: "/admin/applications", count: apps.data.length, loading: apps.loading, note: pendingApps ? `${pendingApps} new` : undefined },
    { label: "Agreements", href: "/admin/agreements", count: agreements.data.length, loading: agreements.loading },
    { label: "Completions", href: "/admin/completions", count: completions.data.length, loading: completions.loading, note: pendingCompletions ? `${pendingCompletions} pending` : undefined },
    { label: "Waitlist", href: "/admin/waitlist", count: waitlist.data.length, loading: waitlist.loading },
    { label: "Contact", href: "/admin/contact", count: contact.data.length, loading: contact.loading, note: unhandledContact ? `${unhandledContact} unhandled` : undefined },
    { label: "Subscribers", href: "/admin/subscribers", count: subscribers.data.length, loading: subscribers.loading },
  ];

  return (
    <AdminShell title="Overview">
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Overview</h1>
      <p className="mt-1 text-sm text-subtle">Live counts across the Studio's inbound data.</p>

      {anyError && (
        <div role="alert" className="mt-6 rounded-md border border-journal/40 bg-journal/10 px-4 py-3 text-sm text-journal">
          Couldn't load some data — {anyError}. If you just signed in, your account may not be provisioned as an admin.
        </div>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            to={c.href}
            className="group rounded-lg border border-[var(--hairline)] bg-surface-1 p-5 transition-colors duration-standard hover:border-[var(--hairline-strong)]"
          >
            <div className="flex items-center justify-between">
              <p className="mono-label">{c.label}</p>
              <ArrowRight className="h-4 w-4 text-subtle transition-transform duration-fast group-hover:translate-x-0.5 group-hover:text-ink" />
            </div>
            <p className="mt-3 font-display text-3xl font-semibold text-ink">{c.loading ? "—" : c.count}</p>
            {c.note && <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-operations">{c.note}</p>}
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
