import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";

export interface EditorialSection {
  title: string;
  body?: string;
  /** Rendered as a card grid when present. */
  items?: { title: string; body: string; meta?: string; href?: string; ctaLabel?: string }[];
  columns?: 2 | 3;
}

export interface EditorialPageProps {
  title: string;
  description: string;
  path: string;
  breadcrumbLabel: string;
  kicker: string;
  heading: string;
  intro: string;
  status?: string; // honest status chip (e.g. "Not announced")
  cta?: { label: string; href: string; external?: boolean };
  /** Optional banner image — grayscale, colorizes on hover. */
  heroImage?: { src: string; alt?: string };
  sections: EditorialSection[];
  children?: React.ReactNode;
}

/** Consistent editorial page shell for content-driven marketing/doc surfaces. */
export function EditorialPage({
  title, description, path, breadcrumbLabel, kicker, heading, intro, status, cta, heroImage, sections, children,
}: EditorialPageProps) {
  return (
    <StudioPage
      title={title}
      description={description}
      path={path}
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: breadcrumbLabel, href: path },
      ]}
    >
      <section className="container-wide py-14 md:py-20">
        <div className="flex flex-wrap items-center gap-3">
          <p className="mono-label">{kicker}</p>
          {status && (
            <span className="rounded-sm bg-surface-2 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">
              {status}
            </span>
          )}
        </div>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
          {heading}
        </h1>
        <p className="mt-4 max-w-[64ch] text-lg leading-relaxed text-subtle">{intro}</p>
        {heroImage && (
          <div className="group mt-8 overflow-hidden rounded-lg border border-[var(--hairline)]">
            <div className="relative aspect-[16/6] w-full overflow-hidden bg-surface-0 md:aspect-[16/5]">
              <img
                src={heroImage.src}
                alt={heroImage.alt ?? ""}
                loading="lazy"
                className="img-bw h-full w-full object-cover"
              />
            </div>
          </div>
        )}
        {cta && (
          <div className="mt-7">
            {cta.external ? (
              <a href={cta.href} target="_blank" rel="noopener noreferrer" className="studio-button studio-button-primary">
                {cta.label} <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : cta.href.startsWith("#") ? (
              /* In-page target — a router Link would treat the hash as a path. */
              <a href={cta.href} className="studio-button studio-button-primary">
                {cta.label} <ArrowRight className="h-4 w-4" />
              </a>
            ) : (
              <Link to={cta.href} className="studio-button studio-button-primary">
                {cta.label} <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        )}

        {sections.map((s) => (
          <div key={s.title} className="mt-12 border-t border-[var(--hairline)] pt-10">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{s.title}</h2>
            {s.body && <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-subtle">{s.body}</p>}
            {s.items && (
              <div className={`mt-6 grid gap-3 ${s.columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
                {s.items.map((item) => (
                  <div key={item.title} className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
                    {item.meta && <p className="mono-label mb-2">{item.meta}</p>}
                    <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-subtle">{item.body}</p>
                    {item.href && <Link to={item.href} className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm text-ink underline underline-offset-4">{item.ctaLabel ?? "Explore"} <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {children}
      </section>
    </StudioPage>
  );
}
