import { type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { AlertTriangle, LogOut } from "lucide-react";
import { useAuth } from "@/auth/AuthContext";
import { Seo } from "@/components/Seo";

export interface AppNavItem {
  label: string;
  href: string;
}

/** Shared shell for authenticated surfaces (dashboard + admin). */
export function AppLayout({
  title,
  section,
  nav,
  children,
}: {
  title: string;
  section: string;
  nav: AppNavItem[];
  children: ReactNode;
}) {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-surface-0 text-ink">
      <Seo title={title} description="Authenticated PlotArmour Studio workspace (demo)." robots="noindex, nofollow" />

      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--hairline)] bg-surface-0/90 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2" aria-label="PlotArmour Studio home">
              <span className="grid h-7 w-7 place-items-center rounded-md border border-[var(--hairline-strong)] bg-surface-1 font-mono text-[10px] font-semibold text-ink">PA</span>
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">{section}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-subtle sm:inline">{user.name}</span>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--hairline-strong)] px-2.5 py-1.5 text-[13px] text-subtle transition-colors duration-fast hover:text-ink"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Demo notice */}
      <div className="flex items-center gap-2 border-b border-experiments/25 bg-experiments/10 px-5 py-2 text-[12px] text-ink">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-experiments" />
        <span>
          Demonstration shell. Access control here is client-side only — production requires
          server-side authorization for every protected action.
        </span>
      </div>

      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-8 lg:grid-cols-[200px_minmax(0,1fr)]">
        {/* Sidebar */}
        <nav aria-label={section} className="lg:sticky lg:top-24 lg:self-start">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  end
                  className={({ isActive }) =>
                    `block whitespace-nowrap rounded-md px-3 py-2 text-sm transition-colors duration-fast ${
                      isActive ? "bg-surface-2 text-ink" : "text-subtle hover:bg-surface-1 hover:text-ink"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Content */}
        <main id="main" className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
