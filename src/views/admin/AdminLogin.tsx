import { useState, type FormEvent } from "react";
import { ArrowRight, Check, AlertCircle } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { sendAdminMagicLink } from "@/lib/admin";

/** Magic-link sign-in for admins. No public sign-up — accounts are provisioned. */
export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Enter a valid email.");
      return;
    }
    setLoading(true);
    setError("");
    const redirectTo = `${window.location.origin}/admin`;
    const { error: err } = await sendAdminMagicLink(email, redirectTo);
    setLoading(false);
    // Do not reveal whether an email is a provisioned admin — always show "sent".
    if (err && !/signups not allowed|not allowed/i.test(err.message)) {
      setError("Couldn't send the link — please try again.");
      return;
    }
    setSent(true);
  };

  return (
    <StudioPage
      title="Admin sign-in · PlotArmour Studio"
      description="Sign in to the PlotArmour Studio admin console."
      path="/admin/login"
    >
      <section className="container-read py-16 md:py-24">
        <p className="mono-label">Studio admin</p>
        <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
          Sign in to the console.
        </h1>
        <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-subtle">
          Admin access is by magic link. Enter your provisioned admin email and we'll send a
          one-time sign-in link.
        </p>

        {sent ? (
          <div className="mt-8 max-w-md rounded-lg border border-engineering/25 bg-engineering/10 p-7">
            <span className="grid h-10 w-10 place-items-center rounded-md border border-engineering/30 text-engineering">
              <Check className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold text-ink">Check your inbox</h2>
            <p className="mt-2 text-sm leading-relaxed text-subtle">
              If <span className="text-ink">{email}</span> is a provisioned admin, a sign-in link is
              on its way. The link opens the console directly.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-8 max-w-md">
            {error && (
              <div role="alert" className="mb-4 flex items-start gap-2.5 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            )}
            <label htmlFor="admin-email" className="text-[13px] font-medium text-ink">
              Admin email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@theplotarmour.xyz"
              className="mt-1.5 w-full rounded-md border border-[var(--hairline-strong)] bg-surface-1 px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-ink"
            />
            <button
              type="submit"
              disabled={loading}
              className="studio-button studio-button-primary mt-5 disabled:opacity-60"
            >
              {loading ? "Sending…" : <>Send sign-in link <ArrowRight className="h-4 w-4" /></>}
            </button>
          </form>
        )}
      </section>
    </StudioPage>
  );
}
