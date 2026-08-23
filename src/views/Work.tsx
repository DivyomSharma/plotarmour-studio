import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { useVentures } from "@/hooks/useContent";

interface Project {
  slug: string;
  name: string;
  type: string;
  kind: "client" | "venture";
  tags: string[];
  description: string;
  banner: string;
  link: string;
}

const CLIENT_PROJECTS: Project[] = [
  {
    slug: "pro1st",
    name: "PRO1ST",
    type: "Professional Audio Storefront",
    kind: "client",
    tags: ["E-commerce", "Brand Identity", "Spec Engine", "Marketing"],
    description: "A custom headless storefront and specifications engine for professional audio equipment. Refined brand design, dynamic catalog configurator, and real-time inventory management.",
    banner: "/pro1st.png",
    link: "https://pro1st.vercel.app",
  },
  {
    slug: "veda",
    name: "VEDA",
    type: "Manufacturing Quality & Operations",
    kind: "client",
    tags: ["Product Design", "PWA", "Operations", "Factory QC"],
    description: "A factory quality and operations platform for Carxen, an automotive seat-cover manufacturer. Mobile-first PWA replacing paper QC with role-specific workflows, automatic inspection templates, and photo-verified sign-off.",
    banner: "/veda.png",
    link: "/work/veda",
  },
];

export default function Work() {
  const { data: ventures } = useVentures();
  const [filter, setFilter] = useState<"all" | "client" | "venture">("all");

  const normalizedVentures = useMemo<Project[]>(() => {
    return (ventures ?? []).map((v) => ({
      slug: v.slug,
      name: v.name,
      type: v.domain,
      kind: "venture",
      tags: v.tags,
      description: v.summary,
      banner: `/assets/ventures/${v.slug}.png`,
      link: v.canonicalPath,
    }));
  }, [ventures]);

  const items = useMemo(() => {
    if (filter === "client") return CLIENT_PROJECTS;
    if (filter === "venture") return normalizedVentures;
    return [...CLIENT_PROJECTS, ...normalizedVentures];
  }, [filter, normalizedVentures]);

  return (
    <StudioPage
      title="Selected Work · PlotArmour Studio"
      description="PlotArmour Studio's selected portfolio — brands, digital products, and systems we've shipped for clients and built for ourselves."
      path="/work"
    >
      <section className="container-wide py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="mono-label">PORTFOLIO</p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
            Selected Work
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-subtle">
            Ecosystem proof. Explore the products we build for clients alongside the ventures we spin out internally.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-4 scrollbar-none">
          {[
            { id: "all", label: "All Work" },
            { id: "client", label: "Client Work (Selected Work)" },
            { id: "venture", label: "Owned Ventures" },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => setFilter(opt.id as typeof filter)}
              className={`whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors duration-fast ${
                filter === opt.id
                  ? "bg-surface-2 text-ink"
                  : "text-subtle hover:bg-surface-1 hover:text-ink"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {items.map((item) => {
            const isExternal = item.link.startsWith("http");
            const CardWrapper = isExternal ? "a" : Link;
            const linkProps = isExternal
              ? { href: item.link, target: "_blank", rel: "noopener noreferrer" }
              : { to: item.link };

            return (
              <CardWrapper
                key={item.slug}
                {...linkProps}
                className="group flex flex-col overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1 transition-colors duration-standard hover:border-[var(--hairline-strong)]"
              >
                {/* Image banner */}
                <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-[var(--hairline)] bg-surface-0">
                  <img
                    src={item.banner}
                    alt={`${item.name} banner`}
                    loading="lazy"
                    className="img-bw h-full w-full object-cover group-hover:scale-[1.02]"
                  />
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-sm px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] font-semibold ${
                          item.kind === "client"
                            ? "bg-operations/15 text-operations"
                            : "bg-research/15 text-research"
                        }`}
                      >
                        {item.kind === "client" ? "Client Work" : "Owned Venture"}
                      </span>
                      <span className="text-[11px] text-subtle font-mono">{item.type}</span>
                    </div>

                    <h2 className="font-display text-2xl font-semibold text-ink group-hover:text-ink/80 transition-colors">
                      {item.name}
                    </h2>

                    <p className="text-[14px] leading-relaxed text-subtle">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--hairline)] pt-4 text-sm text-subtle group-hover:text-ink transition-colors duration-fast">
                    <span className="flex items-center gap-1.5">
                      {item.kind === "client" 
                        ? (isExternal ? "Visit live website" : "Read case study") 
                        : "Explore venture"}
                      {isExternal ? (
                        <ExternalLink className="h-4 w-4" />
                      ) : (
                        <ArrowRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5" />
                      )}
                    </span>
                    <div className="flex gap-2">
                      {item.tags.slice(0, 2).map((t) => (
                        <span key={t} className="rounded-sm bg-surface-2 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-subtle">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </section>
    </StudioPage>
  );
}
