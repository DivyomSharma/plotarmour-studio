import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ECOSYSTEM_LINKS, FOOTER_GROUPS } from "@/content/navigation";
import { STUDIO } from "@/content/studio";
import { supabase } from "@/lib/supabase";
import { MERCH_URL } from "@/content/figures";
import { REGISTRATIONS, whatsappLink } from "@/content/contact";

export function Footer() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false); // unchecked by default (PRD §27.3)
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const year = new Date().getFullYear();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading || !consent) return;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) { setSubmitError("Enter a valid email address."); return; }
    setLoading(true);
    setSubmitError("");
    // Upsert — re-subscribing a lapsed address restores 'active' status cleanly.
    try {
    const { error } = await supabase
      .from("newsletter_subscribers")
      .upsert({ email: email.trim() }, { onConflict: "email" })
      .select();
    if (error) {
      setSubmitError("Something went wrong — try again.");
      return;
    }
    setSubmitted(true);
    } catch {
      setSubmitError("Subscription could not be confirmed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="border-t border-[var(--hairline)] bg-surface-0">
      <div className="container-wide py-16">
        {/* Ecosystem map + newsletter */}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
          <div>
            <Link to="/" className="flex items-center gap-2.5" aria-label="PlotArmour home">
              <img src="/logo-mark.png" alt="" aria-hidden="true" className="h-7 w-auto" />
              <span className="plotarmour-wordmark text-[15px] text-ink">
                <span className="plotarmour-wordmark-label">PLOTARMOUR</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-subtle">{STUDIO.mission}</p>

            <div className="mt-6">
              <p className="mono-label">Ecosystem</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {ECOSYSTEM_LINKS.map((v) => (
                  <li key={v.href}>
                    <Link
                      to={v.href}
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--hairline)] bg-surface-1 px-3 py-1.5 text-xs text-ink transition-colors duration-fast hover:border-[var(--hairline-strong)]"
                    >
                      <span className="font-mono text-[10px] text-subtle">{v.mark}</span>
                      {v.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <p className="mono-label">Updates</p>
            {submitted ? (
              <p className="mt-3 rounded-md border border-engineering/25 bg-engineering/10 px-4 py-3 text-sm text-ink">
                Thanks — you're on the list. We'll only send PlotArmour updates.
              </p>
            ) : (
              <form onSubmit={onSubmit} className="mt-3 space-y-3" noValidate>
                {submitError && <p role="alert" className="rounded-md border border-red-500/30 px-4 py-3 text-sm text-red-400">{submitError}</p>}
                <label htmlFor="footer-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-md border border-[var(--hairline-strong)] bg-surface-1 px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-ink"
                />
                <label className="flex items-start gap-2.5 text-[13px] leading-snug text-subtle">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
                  />
                  <span>
                    I agree to receive PlotArmour updates by email. I can request removal at any time. <Link to="/privacy" className="underline underline-offset-4">Privacy notice.</Link>
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={!consent || !email || loading}
                  className="studio-button studio-button-secondary w-full disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {loading ? "Subscribing…" : "Subscribe"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Route groups */}
        <div className="mt-14 grid grid-cols-2 gap-8 border-t border-[var(--hairline)] pt-10 md:grid-cols-4">
          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="mono-label">{group.title}</p>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="text-sm text-subtle transition-colors duration-fast hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Legal + status line */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--hairline)] pt-8 text-xs text-subtle md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-mono">© {year} PlotArmour</span>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-ink">WhatsApp <ArrowUpRight className="h-3 w-3" /></a>
            <a href={MERCH_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-ink">Merch <ArrowUpRight className="h-3 w-3" /></a>
            <a
              href={STUDIO.mainSite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink"
            >
              PlotArmour <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
          <span className="inline-flex items-center gap-2 font-mono">
            <span className="h-1.5 w-1.5 rounded-full bg-engineering" />
            {STUDIO.status}
          </span>
        </div>
        <ul className="mt-5 flex flex-col gap-1 text-xs text-subtle md:flex-row md:flex-wrap md:gap-x-5" aria-label="Business registrations">
          {REGISTRATIONS.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
