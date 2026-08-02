import { type ReactNode } from "react";
import { Navigate, useLocation, Link } from "react-router-dom";
import { useAuth, type Role } from "@/auth/AuthContext";

/**
 * Client-side route guard for the demo authenticated surfaces. Redirects guests
 * to /auth and shows a clear access explanation when a signed-in user lacks the
 * required role (PRD §14.5 draft/private). NOT a security boundary — real
 * enforcement must be server-side.
 */
export function RequireAuth({ role, children }: { role?: Exclude<Role, "guest">; children: ReactNode }) {
  const { user, isAuthed } = useAuth();
  const location = useLocation();

  if (!isAuthed) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  if (role === "admin" && user.role !== "admin") {
    return (
      <div className="min-h-screen bg-surface-0 text-ink">
        <div className="container-read py-24">
          <p className="mono-label">Access restricted</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-ink">Admin access required</h1>
          <p className="mt-3 text-subtle">
            You're signed in as a builder. This area is limited to Studio admins. Switch demo role
            from the sign-in screen to preview it.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/dashboard" className="studio-button studio-button-secondary">Go to dashboard</Link>
            <Link to="/auth" className="studio-button studio-button-ghost">Switch role</Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
