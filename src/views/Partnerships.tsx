import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { whatsappLink } from "@/content/contact";
import { DEFAULT_SITE_URL } from "@/lib/site";
import {
  ENGINES,
  PARTNER_FAQ,
  PARTNER_INDUSTRIES,
  PARTNER_MODELS,
  PARTNER_TESTS,
  offeringCount,
} from "@/content/partnerships";

const STEPS = [
  { name: "Start with your customers", body: "Tell us what customers already buy from you, what else they ask for, and what you can deliver better than others." },
  { name: "Choose one paid offer", body: "We identify the buyer, what they would pay for, and a simple way to test demand." },
  { name: "Test it under your brand", body: "Where eligible, try one software workflow free for 15 days. We agree what to test and build only what that test needs." },
  { name: "Decide how to launch", body: "If you decide to launch after the pilot, we agree who delivers the service and quote the subscription tier and any separate technical services." },
];

const DESCRIPTION =
  "Launch a paid offer under your own brand. Keep your sales revenue and pay a PlotArmour technology subscription based on active customer accounts.";

export default function Partnerships() {
  const total = offeringCount();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "PlotArmour partner programme",
        serviceType: "Partner-led revenue programmes",
        description: DESCRIPTION,
        url: `${DEFAULT_SITE_URL}/partnerships`,
        areaServed: { "@type": "Country", name: "India" },
        provider: { "@id": `${DEFAULT_SITE_URL}/#org` },
        audience: { "@type": "BusinessAudience", audienceType: "Businesses with an existing customer base" },
      },
      {
        "@type": "ItemList",
        name: "Industries with partner programmes",
        itemListElement: PARTNER_INDUSTRIES.map((industry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: industry.name,
          url: `${DEFAULT_SITE_URL}/partnerships/${industry.slug}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: PARTNER_FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <StudioPage
      title="Partner programme: add a new revenue stream · PlotArmour"
      description={DESCRIPTION}
      path="/partnerships"
      schema={schema}
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Partnerships", href: "/partnerships" },
      ]}
    >
      <section className="container-wide pb-12 pt-14 md:pt-20">
        <h1 className="max-w-4xl font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
          Your customers. Your brand. New revenue.
        </h1>
        <p className="mt-6 max-w-[66ch] text-lg leading-relaxed text-subtle">
          What else would your customers pay you for? We start with the expertise, relationships or products you
          already have, then help you launch one new paid offer. You keep your brand, domain, pricing, customer relationships and all sales revenue.
          PlotArmour builds and maintains the technology you need, whether that is a launch page, a portal, an app or a storefront.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink("Hi PlotArmour, I want to explore a paid offer for my existing customers. My business is:")} target="_blank" rel="noopener noreferrer" className="studio-button studio-button-primary">
            Explore a pilot on WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="#industries" className="studio-button studio-button-secondary">
            See {total} examples by industry
            <ArrowRight className="h-4 w-4 rotate-90" />
          </a>
        </div>
      </section>

      <section className="container-wide border-t border-[var(--hairline-strong)] py-14" aria-labelledby="how-it-works">
        <h2 id="how-it-works" className="font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
          How a partnership works
        </h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.name} className="border-t border-[var(--hairline-strong)] pt-4">
              <p className="font-mono text-xs text-subtle">{index + 1}</p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-ink">{step.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-subtle">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="industries" className="container-wide scroll-mt-24 border-t border-[var(--hairline-strong)] py-14" aria-labelledby="by-industry">
        <h2 id="by-industry" className="font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
          Examples by industry
        </h2>
        <p className="mt-3 max-w-[60ch] text-base text-subtle">
          {total} examples across {PARTNER_INDUSTRIES.length} industries. Use them to get ideas, not to pick a template.
          The right offer depends on what your customers need and would pay for.
        </p>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PARTNER_INDUSTRIES.map((industry) => (
            <li key={industry.slug} className="group relative flex flex-col overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1 transition-colors duration-standard hover:border-[var(--hairline-strong)] focus-within:border-ink">
              <div className="aspect-[3/2] overflow-hidden">
                <img src={`/images/work/${industry.cover}.webp`} alt="" width={768} height={512} loading="lazy" className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink">
                  <Link to={`/partnerships/${industry.slug}`} className="after:absolute after:inset-0 after:content-['']">
                    {industry.name}
                  </Link>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-subtle">For {industry.partners}.</p>
                <p className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-ink">
                  {industry.offerings.length} programmes
                  <ArrowRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5" />
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-wide border-t border-[var(--hairline-strong)] py-14" aria-labelledby="what-qualifies">
        <h2 id="what-qualifies" className="font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
          What we agree to build
        </h2>
        <p className="mt-3 max-w-[62ch] text-base text-subtle">
          A programme has to pass six tests. This keeps out anything a customer could do alone with a chatbot or a
          design tool.
        </p>
        <dl className="mt-8 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
          {PARTNER_TESTS.map((test) => (
            <div key={test.name} className="border-t border-[var(--hairline)] py-4">
              <dt className="font-display text-lg font-semibold text-ink">{test.name}</dt>
              <dd className="mt-1 text-[15px] leading-relaxed text-subtle">{test.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-wide border-t border-[var(--hairline-strong)] py-14" aria-labelledby="engines">
        <h2 id="engines" className="font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
          Reusable systems we can build on
        </h2>
        <p className="mt-3 max-w-[62ch] text-base text-subtle">
          We reuse Verity and other shared components where they fit. Your customers’ needs determine what we build.
        </p>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ENGINES.map((engine) => (
            <li key={engine.id} className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">{engine.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-subtle">{engine.summary}</p>
              <p className="mt-4 text-sm text-ink">{engine.powers.join(" · ")}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-wide border-t border-[var(--hairline-strong)] py-14" aria-labelledby="models">
        <h2 id="models" className="font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
          What you pay PlotArmour
        </h2>
        <dl className="mt-8 grid gap-x-10 md:grid-cols-3">
          {PARTNER_MODELS.map((model) => (
            <div key={model.name} className="border-t border-[var(--hairline)] py-4">
              <dt className="font-display text-lg font-semibold text-ink">{model.name}</dt>
              <dd className="mt-1 text-[15px] leading-relaxed text-subtle">{model.body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-[62ch] text-sm text-subtle">
          If you decide to launch after the pilot, you get a quote for your subscription tier and any separately scoped
          work before you commit.
        </p>
      </section>

      <section className="container-wide border-t border-[var(--hairline-strong)] py-14 pb-24" aria-labelledby="partner-faq">
        <h2 id="partner-faq" className="font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
          Questions partners ask
        </h2>
        <dl className="mt-8 max-w-3xl">
          {PARTNER_FAQ.map((item) => (
            <div key={item.q} className="border-t border-[var(--hairline)] py-5">
              <dt className="font-display text-lg font-semibold text-ink">{item.q}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-subtle">{item.a}</dd>
            </div>
          ))}
        </dl>
        <a href={whatsappLink("Hi PlotArmour, I want to explore a paid offer for my existing customers. My business is:")} target="_blank" rel="noopener noreferrer" className="studio-button studio-button-primary mt-6">
          Start with a WhatsApp message
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </section>
    </StudioPage>
  );
}
