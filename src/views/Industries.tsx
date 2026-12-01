import { ArrowUpRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { INDUSTRIES } from "@/content/industries";
import { whatsappLink } from "@/content/contact";

export default function Industries() {
  return (
    <StudioPage
      title="Industries · PlotArmour"
      description="Software, automation, design and commerce solutions PlotArmour can assemble for manufacturing, textiles, distribution, retail, real estate, healthcare, education, logistics and more."
      path="/industries"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Industries", href: "/industries" },
      ]}
    >
      <section className="container-wide pb-12 pt-14 md:pt-20">
        <h1 className="max-w-4xl font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
          Start from your industry.
        </h1>
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-subtle">
          We combine software, AI, design, commerce and operations around the way a sector works. These are solutions
          we can assemble, scoped to your business.
        </p>
      </section>

      <section className="container-wide pb-24" aria-label="Industries">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <li key={industry.name} className="group relative flex flex-col overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1 transition-colors duration-standard hover:border-[var(--hairline-strong)] focus-within:border-ink">
              <div className="aspect-[3/2] overflow-hidden">
                <img src={`/images/work/${industry.cover}.webp`} alt="" width={768} height={512} loading="lazy" className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink">{industry.name}</h2>
                <ul className="mt-4 list-disc space-y-1 pl-4 text-[15px] leading-relaxed text-subtle">
                  {industry.solutions.map((solution) => (
                    <li key={solution}>{solution}</li>
                  ))}
                </ul>
                {industry.note && <p className="mt-3 text-sm text-ink">{industry.note}</p>}
                <a href={whatsappLink(`Hi PlotArmour, we work in ${industry.name} and want to discuss a solution.`)} target="_blank" rel="noopener noreferrer" aria-label={`Discuss ${industry.name} solutions on WhatsApp (opens in a new tab)`} className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-6 text-sm font-medium text-ink after:absolute after:inset-0 after:content-['']">
                  Discuss your setup
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </StudioPage>
  );
}
