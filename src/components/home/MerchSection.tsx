import { ArrowUpRight } from "lucide-react";
import { MERCH_URL } from "@/content/figures";

export function MerchSection() {
  return (
    <section className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="merch-heading">
      <div className="container-wide grid overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-surface-1 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative min-h-[360px] overflow-hidden border-b border-[var(--hairline)] lg:min-h-[520px] lg:border-b-0 lg:border-r">
          <img src="/images/store-gifting.webp" alt="An open PlotArmour onboarding gift box with apparel, a notebook and a bottle" width={1400} height={933} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <p className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75">PlotArmour Merch / 01</p>
        </div>
        <div className="flex flex-col p-7 md:p-10 lg:p-12">
          <p className="mono-label">PlotArmour Merch</p>
          <h2 id="merch-heading" className="mt-7 max-w-[12ch] font-display text-[clamp(2.4rem,4.8vw,4.75rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-ink">
            Things teams keep.
          </h2>
          <p className="mt-7 max-w-[42ch] text-base leading-relaxed text-subtle md:text-lg">
            Bulk merch, swag kits and corporate gifting for colleges, schools, startups and corporate teams across India.
          </p>
          <div className="mt-9 grid grid-cols-2 gap-px border border-[var(--hairline)] bg-[var(--hairline)]">
            <div className="bg-surface-0 p-4"><span className="font-mono text-[11px] text-subtle">BULK</span><p className="mt-2 text-sm text-ink">Campus and team apparel</p></div>
            <div className="bg-surface-0 p-4"><span className="font-mono text-[11px] text-subtle">KITS</span><p className="mt-2 text-sm text-ink">Onboarding and events</p></div>
          </div>
          <a href={MERCH_URL} target="_blank" rel="noopener noreferrer" className="studio-button studio-button-primary mt-auto self-start pt-3 md:mt-12">
            Explore PlotArmour Merch <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
