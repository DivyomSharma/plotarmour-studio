import { AppLayout } from "@/components/app/AppLayout";
import { ADMIN_NAV } from "@/content/appNav";
import { ANNOUNCEMENTS } from "@/content/workspace";

export default function AdminAnnouncements() {
  return (
    <AppLayout title="Announcements · PlotArmour Studio" section="Studio admin" nav={ADMIN_NAV}>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Announcements</h1>
      <p className="mt-1 text-sm text-subtle">Audience-targeted notices. Publication state and authorship are logged.</p>

      <div className="mt-6 grid gap-3">
        {ANNOUNCEMENTS.map((a) => (
          <div key={a.id} className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">
              <span>{a.kind}</span>
              <span>{new Date(a.date).toLocaleDateString()}</span>
              <span className="rounded-sm bg-engineering/15 px-1.5 py-0.5 text-engineering">Published</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-semibold text-ink">{a.title}</h2>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
