import { ArrowRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";

const OFFERINGS = [
  {
    title: "Streetwear and apparel",
    items: ["Oversized t-shirts", "Hoodies and sweatshirts", "Jackets and zipper apparel", "Custom-designed collections", "Team and community clothing"],
  },
  {
    title: "Institutional and bulk merchandise",
    items: ["University and college merchandise", "IIT and IIM requirements", "School merchandise", "Society and student-community apparel", "Event and conference merchandise"],
  },
  {
    title: "Corporate merchandise and gifting",
    items: ["Employee merchandise", "Onboarding kits", "Event kits", "Promotional merchandise", "Custom gifting"],
  },
  {
    title: "Production and execution",
    items: ["Artwork preparation", "Print and garment specifications", "Sourcing and production coordination", "Packaging and quality checking", "Bulk-order fulfilment"],
  },
];

const STEPS = ["Garment and artwork brief", "Fabric, fit and print sample", "Written scope and quantity approval", "Production", "Quality check and packaging", "Dispatch"];

const Store = () => (
  <StudioPage
    title="Apparel & Bulk Merch · PlotArmour"
    description="Custom apparel, merchandise and kits for brands, communities, institutions and teams, from artwork and sampling to production and dispatch."
    path="/store"
  >
    {/* Hero */}
    <section className="relative isolate overflow-hidden">
      <img
        src="/images/store-hero.webp"
        alt=""
        aria-hidden="true"
        width={2400}
        height={800}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
      <div className="container-wide py-24 md:py-36">
        <h1 className="max-w-4xl font-display text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink">
          Custom apparel. Made for your brand.
        </h1>
        <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-ink/80 md:text-xl">
          We started by running our own online stores. Today we make garments and merchandise for brands, institutions, communities and teams. Bring an artwork file, a garment reference or an idea you want to sample.
        </p>
        <a href="https://merch.plotarmour.in/order" className="studio-button studio-button-primary mt-9">
          Request a bulk merch quote
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>

    {/* Offerings */}
    <section className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="offer-heading">
      <div className="container-wide">
        <h2 id="offer-heading" className="max-w-3xl font-display text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink">
          What we make, and how far we take it.
        </h2>
        <div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {OFFERINGS.map((o) => (
            <div key={o.title} className="border-t border-[var(--hairline-strong)] pt-6">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{o.title}</h3>
              <ul className="mt-5 space-y-2.5">
                {o.items.map((item) => (
                  <li key={item} className="flex items-baseline gap-3 text-base text-subtle">
                    <span aria-hidden="true" className="h-px w-4 shrink-0 translate-y-[-0.3em] bg-ink/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Institutional process */}
    <section className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="inst-heading">
      <div className="container-wide grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
        <div>
          <h2 id="inst-heading" className="font-display text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink">
            Built for how institutions actually buy.
          </h2>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-subtle">
            We handle garment production and coordinate your order from sample to dispatch. The quote specifies which steps our team handles and which use specialist partners. Share quantities, size split, print placements, destination and required date so we can confirm feasibility before you commit.
          </p>
          <img
            src="/images/store-institutional.webp"
            alt="Packed cartons of folded apparel beside a navy varsity jacket"
            width={1400}
            height={933}
            loading="lazy"
            className="mt-10 w-full rounded-lg border border-[var(--hairline-strong)] object-cover"
          />
        </div>
        <ol className="grid gap-px overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-[var(--hairline)] sm:grid-cols-2">
          {STEPS.map((step, i) => (
            <li key={step} className="flex items-center gap-4 bg-surface-1 p-5">
              <span className="font-mono-nums text-sm text-subtle">{i + 1}</span>
              <span className="text-base font-medium text-ink">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* Philosophy + CTA */}
    <section className="border-t border-[var(--hairline)] py-20 md:py-32">
      <div className="container-wide">
        <img
          src="/images/store-gifting.webp"
          alt="An open onboarding gift box with a t-shirt, notebook, bottle and card"
          width={1400}
          height={933}
          loading="lazy"
          className="mb-14 aspect-[21/9] w-full rounded-lg border border-[var(--hairline-strong)] object-cover"
        />
        <p className="max-w-[24ch] font-display text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
          A t-shirt can represent a university, an event, a company or an idea.
        </p>
        <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-subtle">
          The design matters. The material matters. The production matters. Our job is to make the whole process
          easier, more coordinated and more professional.
        </p>
        <a href="https://merch.plotarmour.in/order" className="studio-button studio-button-primary mt-10">
          Request a bulk merch quote
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  </StudioPage>
);

export default Store;
