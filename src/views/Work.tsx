import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { useVentures } from "@/hooks/useContent";
import { VENTURE_COVERS } from "@/content/ventureCovers";
import { STUDIO_FIGURES } from "@/content/figures";

type Kind = "client" | "store" | "venture";

interface Project {
  slug: string;
  name: string;
  kind: Kind;
  type: string;
  description: string;
  image: { src: string; alt: string; w: number; h: number };
  link: string;
  cta: string;
  tags: string[];
}

const KIND_LABEL: Record<Kind, string> = {
  client: "Client build",
  store: "Store",
  venture: "Venture",
};

const FILTER_LABEL: Record<"all" | Kind, string> = {
  all: "All work",
  client: "Client builds",
  store: "Store",
  venture: "Ventures",
};

const FIXED: Project[] = [
  {
    slug: "veda",
    name: "VEDA",
    kind: "client",
    type: "Manufacturing quality and operations",
    description:
      "A factory quality platform for Carxen, an automotive seat-cover manufacturer. A mobile-first PWA that replaced paper QC with role-specific workflows, automatic inspection templates and photo-verified sign-off. It later grew into Verity.",
    image: { src: "/images/work-veda.webp", alt: "VEDA quality-control screens on a phone and tablet", w: 1600, h: 828 },
    link: "/work/veda",
    cta: "Read the case study",
    tags: ["Product design", "PWA", "Factory QC"],
  },
  {
    slug: "pro1st",
    name: "PRO1ST",
    kind: "client",
    type: "Professional audio storefront",
    description:
      "A headless storefront and specifications engine for professional audio equipment: brand refresh, a configurable catalogue and live inventory.",
    image: { src: "/images/work-pro1st.webp", alt: "The PRO1ST storefront home page", w: 1600, h: 740 },
    link: "/work/pro1st",
    cta: "Read the case study",
    tags: ["E-commerce", "Brand", "Spec engine"],
  },
  {
    slug: "institutional",
    name: "Institutional merchandise",
    kind: "store",
    type: `${STUDIO_FIGURES.merchAndCompany[2].value}+ institutions`,
    description:
      "Coordinated apparel programmes for universities, societies, events and companies: artwork, approvals, quantity planning, production, quality checks and fixed delivery dates.",
    image: {
      src: "/images/work-institutional.webp",
      alt: "Plain sweatshirts on hangers in a print shop with a screen-print frame behind",
      w: 1400,
      h: 934,
    },
    link: "/store",
    cta: "See the Store",
    tags: ["Bulk apparel", "Gifting", "Production"],
  },
];

export default function Work() {
  const { data: ventures } = useVentures();
  const [filter, setFilter] = useState<"all" | Kind>("all");

  const ventureItems = useMemo<Project[]>(
    () =>
      (ventures ?? []).map((v) => {
        const cover = VENTURE_COVERS[v.slug];
        return {
          slug: v.slug,
          name: v.name,
          kind: "venture",
          type: v.domain,
          description: v.summary,
          image: cover
            ? { src: cover.src, alt: cover.alt, w: 1600, h: 1067 }
            : { src: `/assets/ventures/${v.slug}.png`, alt: "", w: 1600, h: 1067 },
          link: v.canonicalPath,
          cta: "Open venture",
          tags: v.tags.slice(0, 2),
        };
      }),
    [ventures],
  );

  const all = useMemo(() => [...FIXED, ...ventureItems], [ventureItems]);
  const items = filter === "all" ? all : all.filter((p) => p.kind === filter);
  const count = (k: "all" | Kind) => (k === "all" ? all.length : all.filter((p) => p.kind === k).length);

  const [featured, ...rest] = items;

  return (
    <StudioPage
      title="Work · PlotArmour"
      description="Selected PlotArmour work: client products like VEDA and PRO1ST, institutional merchandise programmes from the Store, and the ventures we build ourselves."
      path="/work"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Work", href: "/work" },
      ]}
    >
      <section className="container-wide pb-10 pt-14 md:pt-20">
        <h1 className="max-w-4xl font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
          Things we have shipped, worn and launched.
        </h1>
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-subtle">
          Software for clients, merchandise for institutions, and companies of our own. The same team works across all
          three.
        </p>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter work">
          {(["all", "client", "store", "venture"] as const).map((k) => {
            const on = filter === k;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(k)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors duration-fast ${
                  on
                    ? "border-ink bg-ink text-surface-0"
                    : "border-[var(--hairline)] bg-surface-1 text-subtle hover:border-[var(--hairline-strong)] hover:text-ink"
                }`}
              >
                {FILTER_LABEL[k]}
                <span className={`font-mono text-[11px] tabular-nums ${on ? "text-surface-0/70" : "text-subtle/70"}`}>
                  {count(k)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="container-wide pb-24">
        {featured && <WorkCard project={featured} featured />}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <WorkCard key={p.slug} project={p} />
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[var(--hairline-strong)] pt-10 md:flex-row md:items-end">
          <p className="max-w-[22ch] font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
            Have something that should be on this page?
          </p>
          <Link to="/contact" className="studio-button studio-button-primary">
            Start a project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </StudioPage>
  );
}

function WorkCard({ project: p, featured = false }: { project: Project; featured?: boolean }) {
  const external = p.link.startsWith("http");
  const Icon = external ? ArrowUpRight : ArrowRight;
  const className = `group flex overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1 transition-colors duration-standard hover:border-[var(--hairline-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
    featured ? "flex-col lg:grid lg:grid-cols-[1.5fr_1fr]" : "flex-col"
  }`;

  const body = (
    <>
      <div className={`relative overflow-hidden bg-surface-0 ${featured ? "aspect-[16/9] lg:aspect-auto lg:min-h-[420px]" : "aspect-[3/2]"}`}>
        <img
          src={p.image.src}
          alt={p.image.alt}
          width={p.image.w}
          height={p.image.h}
          loading={featured ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className={`flex flex-1 flex-col ${featured ? "p-7 md:p-10" : "p-6"}`}>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
          {KIND_LABEL[p.kind]} · {p.type}
        </p>
        <h2
          className={`mt-3 font-display font-semibold tracking-[-0.025em] text-ink ${
            featured ? "text-[clamp(2rem,4vw,3rem)] leading-[1]" : "text-2xl"
          }`}
        >
          {p.name}
        </h2>
        <p className={`mt-4 leading-relaxed text-subtle ${featured ? "text-base md:text-lg" : "text-[15px]"}`}>
          {p.description}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <span className="inline-flex items-center gap-1.5 text-sm text-ink">
            {p.cta}
            <Icon className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5" />
          </span>
          <span className="flex gap-1.5">
            {p.tags.slice(0, featured ? 3 : 2).map((t) => (
              <span key={t} className="rounded-full border border-[var(--hairline)] px-2 py-0.5 text-[11px] text-subtle">
                {t}
              </span>
            ))}
          </span>
        </div>
      </div>
    </>
  );

  return external ? (
    <a href={p.link} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <Link to={p.link} className={className}>
      {body}
    </Link>
  );
}
