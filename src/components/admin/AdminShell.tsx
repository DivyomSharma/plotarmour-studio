import { type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";
import { Seo } from "@/components/Seo";
import { useAdminAuth } from "@/auth/AdminAuthContext";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin" },
  { label: "Applications", href: "/admin/applications" },
  { label: "Agreements", href: "/admin/agreements" },
  { label: "Completions", href: "/admin/completions" },
  { label: "Waitlist", href: "/admin/waitlist" },
  { label: "Contact", href: "/admin/contact" },
  { label: "Subscribers", href: "/admin/subscribers" },
];

/** Shell for the real admin console — live session, not the demo shard. */
export function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  const { email, signOut } = useAdminAuth();

  return (
    <div className="min-h-screen bg-surface-0 text-ink">
      <Seo title={`${title} · Studio Admin`} description="PlotArmour Studio admin console." robots="noindex, nofollow" />

      <header className="sticky top-0 z-30 border-b border-[var(--hairline)] bg-surface-0/90 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2" aria-label="PlotArmour Studio home">
              <img src="/logo-mark.png" alt="" aria-hidden="true" className="h-5 w-auto" />
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Studio admin</span>
          </div>
          <div className="flex items-center gap-3">
            {email && <span className="hidden text-sm text-subtle sm:inline">{email}</span>}
            <button
              type="button"
              onClick={() => signOut()}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--hairline-strong)] px-2.5 py-1.5 text-[13px] text-subtle transition-colors duration-fast hover:text-ink"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-8 lg:grid-cols-[200px_minmax(0,1fr)]">
        <nav aria-label="Admin" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col">
            {ADMIN_NAV.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  end={item.href === "/admin"}
                  className={({ isActive }) =>
                    `block whitespace-nowrap rounded-md px-3 py-2 text-sm transition-colors duration-fast ${
                      isActive ? "bg-surface-2 text-ink" : "text-subtle hover:text-ink"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
