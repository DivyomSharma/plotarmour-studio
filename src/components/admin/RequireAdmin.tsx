import { type ReactNode } from "react";
import { Navigate, useLocation, Link } from "react-router-dom";
import { useAdminAuth } from "@/auth/AdminAuthContext";

/**
 * Real admin route guard. Reflects a live Supabase session + `admins` check.
 * Not the security boundary — RLS is — but keeps non-admins out of the UI.
 */
export function RequireAdmin({ children }: { children: ReactNode }) {
  const { status } = useAdminAuth();
  const location = useLocation();

  if (status === "loading") {
    return <div className="min-h-screen bg-surface-0" />;
  }

  if (status === "signed-out") {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  if (status === "not-admin") {
    return (
      <div className="min-h-screen bg-surface-0 text-ink">
        <div className="container-read py-24">
          <p className="mono-label">Access restricted</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-ink">Not an admin account</h1>
          <p className="mt-3 text-subtle">
            You're signed in, but this account isn't provisioned for the Studio admin console.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/" className="studio-button studio-button-secondary">Back to site</Link>
            <Link to="/admin/login" className="studio-button studio-button-ghost">Use another account</Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
