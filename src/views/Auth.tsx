import { useNavigate, useLocation } from "react-router-dom";
import { ArrowRight, ShieldCheck, Hammer } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { useAuth } from "@/auth/AuthContext";

/**
 * Demo access gateway. Deliberately NOT a credential form — it picks a preview
 * role so the authenticated surfaces can be explored. Real authentication
 * (Google-primary + email/password per the Fellowship PRD) is a Phase-3 backend
 * concern and is never simulated with real credentials here.
 */
export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  const from = (location.state as { from?: string } | null)?.from;

  const enter = (role: "builder" | "admin") => {
    signIn(role);
    navigate(from ?? (role === "admin" ? "/admin" : "/dashboard"), { replace: true });
  };

  return (
    <StudioPage
      title="Sign in · PlotArmour Studio"
      description="Preview the PlotArmour Studio authenticated workspace."
      path="/auth"
    >
      <section className="container-read py-16 md:py-24">
        <p className="mono-label">Workspace preview</p>
        <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
          Enter the workspace.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-subtle">
          This is a demonstration of the authenticated builder and admin surfaces. Pick a role to
          preview it — no account or password is required or collected.
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => enter("builder")}
            className="group flex flex-col items-start rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 text-left transition-colors duration-standard hover:border-[var(--hairline-strong)]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-md border border-[var(--hairline-strong)] text-research">
              <Hammer className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-lg font-semibold text-ink">Enter as builder</h2>
            <p className="mt-2 text-sm leading-relaxed text-subtle">Current work, tasks, learning, and certificates.</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-subtle group-hover:text-ink">
              Go to dashboard <ArrowRight className="h-4 w-4" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => enter("admin")}
            className="group flex flex-col items-start rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 text-left transition-colors duration-standard hover:border-[var(--hairline-strong)]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-md border border-[var(--hairline-strong)] text-operations">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-lg font-semibold text-ink">Enter as Studio admin</h2>
            <p className="mt-2 text-sm leading-relaxed text-subtle">Applications, projects, and the action queue.</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-subtle group-hover:text-ink">
              Go to admin <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
          Demo only · access control is client-side · production requires server-side authorization
        </p>
      </section>
    </StudioPage>
  );
}
