import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { StudioPage } from "@/components/site/StudioPage";

const suggestions = [
  { label: "Ventures", href: "/ventures" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Fellowship", href: "/fellowship" },
  { label: "Internship", href: "/intern" },
];

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <StudioPage
      title="404 · PlotArmour Studio"
      description="The page you requested could not be found on PlotArmour Studio."
      path={location.pathname}
      robots="noindex, follow"
    >
      <section className="container-wide relative py-20 md:py-28">
        <img
          src="/images/empty-404.webp"
          alt=""
          aria-hidden="true"
          width={640}
          height={640}
          className="pointer-events-none mb-8 h-40 w-40 md:absolute md:right-0 md:top-16 md:mb-0 md:h-72 md:w-72"
        />
        <p className="mono-label flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-journal" />
          404 · Not found
        </p>
        <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
          This page doesn't exist.
        </h1>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-subtle">
          The route <span className="font-mono text-ink">{location.pathname}</span> isn't part of the
          Studio. It may have moved, or never existed. Here's where you might be headed:
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <Link
              key={s.href}
              to={s.href}
              className="rounded-md border border-[var(--hairline-strong)] bg-surface-1 px-4 py-2 text-sm text-ink transition-colors duration-fast hover:border-ink"
            >
              {s.label}
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Link to="/" className="studio-button studio-button-primary">
            Back to home
          </Link>
        </div>
      </section>
    </StudioPage>
  );
};

export default NotFound;
