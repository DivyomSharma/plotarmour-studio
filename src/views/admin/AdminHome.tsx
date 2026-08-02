import { Link } from "react-router-dom";
import { AppLayout } from "@/components/app/AppLayout";
import { ADMIN_NAV } from "@/content/appNav";
import { ADMIN_QUEUE, APPLICATIONS, ADMIN_PROJECTS, CERTIFICATES } from "@/content/workspace";

export default function AdminHome() {
  const stats = [
    { label: "Applications", value: APPLICATIONS.length, href: "/admin/applications" },
    { label: "Active projects", value: ADMIN_PROJECTS.length, href: "/admin/projects" },
    { label: "Certificates", value: CERTIFICATES.length, href: "/admin/certificates" },
  ];

  return (
    <AppLayout title="Admin · PlotArmour Studio" section="Studio admin" nav={ADMIN_NAV}>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">System overview</h1>
      <p className="mt-1 text-sm text-subtle">Every material admin action is auditable. Sensitive applicant data is role-restricted.</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} to={s.href} className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5 transition-colors duration-fast hover:border-[var(--hairline-strong)]">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">{s.label}</p>
            <p className="mt-1 font-display text-3xl font-semibold text-ink">{s.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
        <h2 className="mono-label mb-3">Action queue</h2>
        <ul className="space-y-2">
          {ADMIN_QUEUE.map((q) => (
            <li key={q.id}>
              <Link to={q.href} className="flex items-center gap-2 rounded-md border border-[var(--hairline)] bg-surface-0 px-3 py-2.5 text-sm text-ink transition-colors duration-fast hover:border-[var(--hairline-strong)]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-operations" />
                {q.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </AppLayout>
  );
}
