import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import type { ScaffoldRoute } from "@/content/routes";

/**
 * Honest "in development" surface for a not-yet-built route (spec §7 empty
 * state): states purpose, why it matters, and the next viable action. Never a
 * blank page or generic 404.
 */
export default function Placeholder({ route }: { route: ScaffoldRoute }) {
  const params = useParams();
  const slug = params.slug ?? params.member;

  const path = route.path.includes(":") && slug
    ? route.path.replace(/:(slug|member)/, slug)
    : route.path;

  const breadcrumb = [
    { label: "Home", href: "/" },
    ...(route.parent ? [route.parent] : []),
    { label: route.title.split(" · ")[0], href: path },
  ];

  return (
    <StudioPage title={route.title} description={route.description} path={path} breadcrumb={breadcrumb}>
      <section className="container-wide py-16 md:py-24">
        <p className="mono-label flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-experiments" />
          In development
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
          {route.title.split(" · ")[0]}
          {slug && <span className="text-subtle"> · {slug}</span>}
        </h1>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-subtle">{route.purpose}</p>

        <div className="mt-8 max-w-[62ch] rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
          <p className="text-sm leading-relaxed text-subtle">
            This surface is part of the approved information architecture and is being built out. The
            content model, ownership, and states are defined — the published version is on the way.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap gap-3">
          {route.cta && (
            route.cta.external ? (
              <a
                href={route.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-button studio-button-primary is-block"
              >
                {route.cta.label}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <Link to={route.cta.href} className="studio-button studio-button-primary is-block">
                {route.cta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )
          )}
          {/* Offer a home link only when the primary action isn't already home. */}
          {route.cta?.href !== "/" && (
            <Link to="/" className="studio-button studio-button-ghost is-block">
              Back to home
            </Link>
          )}
        </div>
      </section>
    </StudioPage>
  );
}
