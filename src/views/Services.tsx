import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { DEPARTMENTS, READINESS_NOTE, type Readiness } from "@/content/departments";
import { BLUEPRINTS } from "@/content/workListings";
import { whatsappLink } from "@/content/contact";

export default function Services() {
  return (
    <StudioPage
      title="Services · PlotArmour Studio"
      description="PlotArmour's eight service departments: engineering, enterprise systems, AI, automation, creative, commerce, growth and operations, each with honest delivery readiness."
      path="/services"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
      ]}
    >
      <section className="container-wide pb-12 pt-14 md:pt-20">
        <h1 className="max-w-4xl font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
          One business problem. The right mix of teams.
        </h1>
        <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-subtle">
          PlotArmour works across technology, intelligence, design, commerce and operations. We build software,
          intelligent systems, digital experiences and commercial infrastructure, and support them with sourcing,
          manufacturing coordination and execution, shaped around your organisation.
        </p>
        <Link to="/industries" className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink underline decoration-[var(--hairline-strong)] underline-offset-4 hover:decoration-ink">
          Or start from your industry
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link to="/partnerships" className="mt-3 ml-0 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink underline decoration-[var(--hairline-strong)] underline-offset-4 hover:decoration-ink sm:ml-6">
          Have customers already? Add a new revenue stream
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <section className="container-wide pb-12" aria-labelledby="buying-paths">
        <h2 id="buying-paths" className="mb-5 font-display text-2xl font-semibold text-ink">Start with what you need</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
            <h3 className="font-display text-lg font-semibold text-ink">Run your operations better</h3>
            <p className="mt-2 text-sm leading-relaxed text-subtle">Start with one workflow, such as production, stock, quality checks or service visits. We scope what changes and what stays in your existing tools.</p>
            <div className="mt-3 flex flex-wrap gap-x-5">
              <Link to="/services/enterprise" className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4">Explore business software</Link>
              <Link to="/contact?type=software" className="inline-flex min-h-11 items-center text-sm text-subtle hover:text-ink">Show us one workflow</Link>
              <Link to="/journal/factory-job-tracking-paper-excel" className="inline-flex min-h-11 items-center text-sm text-subtle underline underline-offset-4">Guide: factory job tracking</Link>
            </div>
          </article>
          <article className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
            <h3 className="font-display text-lg font-semibold text-ink">Help customers find, buy or reorder</h3>
            <p className="mt-2 text-sm leading-relaxed text-subtle">Choose a catalogue for quote requests, a storefront for online orders, or a portal for customers and dealers who return.</p>
            <div className="mt-3 flex flex-wrap gap-x-5">
              <Link to="/work/pro1st" className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4">See the PRO1ST build</Link>
              <Link to="/contact?type=website" className="inline-flex min-h-11 items-center text-sm text-subtle hover:text-ink">Discuss a website or portal</Link>
              <Link to="/journal/catalogue-website-vs-online-store" className="inline-flex min-h-11 items-center text-sm text-subtle underline underline-offset-4">Guide: catalogue vs online store</Link>
            </div>
          </article>
        </div>
      </section>

      <section className="container-wide pb-20" aria-label="Service departments">
        <ul className="grid gap-6 md:grid-cols-2">
          {DEPARTMENTS.map((d) => (
            <li key={d.slug} className="group relative flex flex-col overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1 transition-colors duration-standard hover:border-[var(--hairline-strong)] focus-within:border-ink">
              <div className="aspect-[16/9] overflow-hidden">
                <img src={`/images/work/${d.cover}.webp`} alt="" width={768} height={512} loading="lazy" className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink">
                  <Link to={`/services/${d.slug}`} className="after:absolute after:inset-0 after:content-['']">
                    {d.name}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-subtle">{d.purpose}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink">{d.groups.map((g) => g.title).join(" · ")}</p>
                <p className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-subtle">
                  {BLUEPRINTS.filter((b) => b.category === d.name).length} blueprints
                  <ArrowRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5" />
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-20 border-t border-[var(--hairline-strong)] pt-10">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">How to read readiness</h2>
          <dl className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {(Object.entries(READINESS_NOTE) as [Readiness, string][]).map(([term, note]) => (
              <div key={term} className="border-t border-[var(--hairline)] py-4">
                <dt className="font-display text-base font-semibold text-ink">{term}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-subtle">{note}</dd>
              </div>
            ))}
          </dl>
          <a href={whatsappLink("Hi PlotArmour, I would like to discuss a project.")} target="_blank" rel="noopener noreferrer" className="studio-button studio-button-primary mt-8">
            Describe your problem on WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </StudioPage>
  );
}
