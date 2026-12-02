import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { whatsappLink } from "@/content/contact";
import { DEFAULT_SITE_URL } from "@/lib/site";
import { ENGINES, PARTNER_INDUSTRIES } from "@/content/partnerships";
import NotFound from "./NotFound";

export default function PartnerIndustry() {
  const { slug } = useParams();
  const industry = PARTNER_INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) return <NotFound />;

  const url = `${DEFAULT_SITE_URL}/partnerships/${industry.slug}`;
  const topThree = industry.offerings.slice(0, 3);
  const faq = [
    {
      q: `What can ${industry.partners} add with PlotArmour?`,
      a: `${topThree.map((o) => `${o.name} for ${o.partner.toLowerCase()}: ${o.summary}`).join(" ")} ${industry.offerings.length > 3 ? `There are ${industry.offerings.length} programmes in this industry in total.` : ""}`.trim(),
    },
    { q: "Do we need a technology team?", a: "No. PlotArmour builds, operates and fulfils the service. You provide your customers, your industry knowledge and your relationships." },
    { q: "How are partners paid?", a: "Terms are agreed per programme: a referral commission, a white-label wholesale rate or revenue sharing. For early pilots we prefer white-label or revenue sharing with no upfront partner investment, and we do not promise a level of revenue." },
    industry.faq,
  ];
  const description = `Partner programmes for ${industry.partners}: ${industry.offerings.map((o) => o.name).slice(0, 4).join(", ")} and more. New paid services for your existing customers, built and fulfilled by PlotArmour.`;
  const engineIds = [...new Set(industry.offerings.map((o) => o.engine))];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `PlotArmour partner programmes for ${industry.name.toLowerCase()}`,
        serviceType: "Partner-led revenue programmes",
        description,
        url,
        areaServed: { "@type": "Country", name: "India" },
        provider: { "@id": `${DEFAULT_SITE_URL}/#org` },
        audience: { "@type": "BusinessAudience", audienceType: industry.partners },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${industry.name} programmes`,
          itemListElement: industry.offerings.map((o) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: o.name, description: o.summary, audience: { "@type": "BusinessAudience", audienceType: o.partner } },
          })),
        },
      },
      // The build adds the BreadcrumbList for every route, so it is not repeated here.
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
      },
    ],
  };

  return (
    <StudioPage
      title={`${industry.name}: partner revenue programmes · PlotArmour`}
      description={description}
      path={`/partnerships/${industry.slug}`}
      schema={schema}
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Partnerships", href: "/partnerships" },
        { label: industry.name, href: `/partnerships/${industry.slug}` },
      ]}
    >
      <section className="container-wide grid gap-10 pb-14 pt-14 md:pt-20 lg:grid-cols-2 lg:items-center">
        <div>
          <h1 className="font-display text-[clamp(2.2rem,5.5vw,4.25rem)] font-semibold leading-[1] tracking-[-0.04em] text-ink">
            {industry.name}
          </h1>
          <p className="mt-5 text-xl leading-snug text-ink">New revenue for {industry.partners}.</p>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-subtle">{industry.intro}</p>
          {industry.note && <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-ink">{industry.note}</p>}
          <a href={whatsappLink(`Hi PlotArmour, we are in ${industry.name} and want to explore a partner programme.`)} target="_blank" rel="noopener noreferrer" className="studio-button studio-button-primary mt-8">
            Explore a pilot on WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <img src={`/images/work/${industry.cover}.webp`} alt={industry.coverAlt} width={768} height={512} className="w-full rounded-lg border border-[var(--hairline)] object-cover" />
      </section>

      <section className="container-wide border-t border-[var(--hairline-strong)] py-14" aria-labelledby="programmes">
        <h2 id="programmes" className="font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
          {industry.offerings.length} programmes for this industry
        </h2>
        <p className="mt-3 max-w-[62ch] text-base text-subtle">
          Each is a pilot concept we scope with a partner before building. None is a finished service yet.
        </p>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {industry.offerings.map((offering) => {
            const engine = ENGINES.find((e) => e.id === offering.engine);
            return (
              <li key={offering.name} className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
                <p className="text-sm text-subtle">For {offering.partner.toLowerCase()}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink">{offering.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-subtle">{offering.summary}</p>
                <p className="mt-4 text-xs text-subtle">System: {engine?.name}</p>
                <a href={whatsappLink(`Hi PlotArmour, I want to discuss the "${offering.name}" partner programme.`)} target="_blank" rel="noopener noreferrer" aria-label={`Discuss ${offering.name} on WhatsApp (opens in a new tab)`} className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink underline decoration-[var(--hairline-strong)] underline-offset-4 hover:decoration-ink">
                  Discuss this programme
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="container-wide border-t border-[var(--hairline-strong)] py-14" aria-labelledby="systems">
        <h2 id="systems" className="font-display text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
          Systems used
        </h2>
        <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
          {engineIds.map((id) => {
            const engine = ENGINES.find((e) => e.id === id)!;
            return (
              <li key={id} className="border-t border-[var(--hairline)] py-4">
                <p className="font-display text-lg font-semibold text-ink">{engine.name}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-subtle">{engine.summary}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="container-wide border-t border-[var(--hairline-strong)] py-14" aria-labelledby="industry-faq">
        <h2 id="industry-faq" className="font-display text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
          Common questions
        </h2>
        <dl className="mt-6 max-w-3xl">
          {faq.map((item) => (
            <div key={item.q} className="border-t border-[var(--hairline)] py-5">
              <dt className="font-display text-lg font-semibold text-ink">{item.q}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-subtle">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav className="container-wide pb-24" aria-label="Other industries">
        <p className="font-display text-lg font-semibold text-ink">Other industries</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {PARTNER_INDUSTRIES.filter((i) => i.slug !== industry.slug).map((i) => (
            <li key={i.slug}>
              <Link to={`/partnerships/${i.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-[var(--hairline)] bg-surface-1 px-4 text-sm text-subtle transition-colors duration-fast hover:border-[var(--hairline-strong)] hover:text-ink">
                {i.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-subtle">
          Also see <Link to="/partnerships" className="text-ink underline underline-offset-4">the partner programme overview</Link> and{" "}
          <Link to="/services" className="text-ink underline underline-offset-4">our services</Link>.
        </p>
      </nav>
    </StudioPage>
  );
}
