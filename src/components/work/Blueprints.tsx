import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BLUEPRINTS, BLUEPRINT_CATEGORIES, type Blueprint, type BlueprintCategory } from "@/content/workListings";
import { whatsappLink } from "@/content/contact";

type Filter = "All" | BlueprintCategory;

export function Blueprints() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = (f: Filter) => (f === "All" ? BLUEPRINTS : BLUEPRINTS.filter((b) => b.category === f));

  return (
    <section
      id="blueprints"
      className="mt-24 scroll-mt-24 border-t border-[var(--hairline-strong)] pt-12 md:mt-32 md:pt-16"
      aria-labelledby="blueprints-heading"
    >
      <h2 id="blueprints-heading" className="max-w-[16ch] font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
        Systems we can build for you.
      </h2>
      <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-subtle md:text-lg">
        {BLUEPRINTS.length} blueprints showing how we would approach common problems. These are not past client
        projects; each one is scoped around your business.
      </p>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter blueprints">
        {(["All", ...BLUEPRINT_CATEGORIES] as const).map((f) => {
          const on = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[13px] transition-colors duration-fast ${
                on
                  ? "border-ink bg-ink text-surface-0"
                  : "border-[var(--hairline)] bg-surface-1 text-subtle hover:border-[var(--hairline-strong)] hover:text-ink"
              }`}
            >
              {f}
              <span className="font-mono text-[11px] tabular-nums">{shown(f).length}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown(filter).map((b) => (
          <BlueprintCard key={b.slug} blueprint={b} />
        ))}
      </ul>
    </section>
  );
}

export function BlueprintCard({ blueprint: b }: { blueprint: Blueprint }) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1 transition-colors duration-standard hover:border-[var(--hairline-strong)] focus-within:border-ink">
      <div className="relative aspect-[3/2] overflow-hidden bg-surface-0">
        <img
          src={`/images/work/${b.slug}.webp`}
          alt=""
          width={768}
          height={512}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-black/75 px-2.5 py-1 text-xs text-white">
          Blueprint
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink">{b.name}</h3>
        <p className="mt-1 text-[13px] text-subtle">
          {b.category} · {b.readiness}
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-subtle">{b.summary}</p>
        <ul className="mt-4 list-disc space-y-1 pl-4 text-sm text-ink marker:text-subtle">
          {b.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <p className="text-xs leading-relaxed text-subtle">{b.stack.join(" · ")}</p>
          {/* The stretched link makes the whole card open the enquiry. */}
          <a
            href={whatsappLink(`Hi PlotArmour, I want to discuss the "${b.name}" blueprint.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Discuss ${b.name} on WhatsApp (opens in a new tab)`}
            className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink after:absolute after:inset-0 after:content-['']"
          >
            Discuss this build
            <ArrowUpRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </li>
  );
}
