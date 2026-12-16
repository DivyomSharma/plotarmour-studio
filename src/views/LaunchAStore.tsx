import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";

const AUDIENCES = [
  { id: "artist", title: "Artists", description: "Build a drop around an album, tour or creative work. Start with artwork rights, the first pieces to sample and a release window.", action: "Plan an artist drop" },
  { id: "community", title: "Communities", description: "Give a club, campus or event a branded place to order. Plan size intake, the preorder close, delivery and how the group handles handover.", action: "Plan a community drop" },
  { id: "brand", title: "Independent brands", description: "Bring an existing range or start with a small collection. Decide what you’ll handle and where you need software, manufacturing or store operations.", action: "Discuss a brand store" },
];

const STEPS = [
  ["Design", "Define the story, artwork rights, audience and first range together."],
  ["Sample", "Review fit, fabric, print and packaging before committing to production."],
  ["Sell", "Set up the approved catalogue, product pages and purchase flow under your brand."],
  ["Fulfil", "Agree on dispatch, returns and the responsibilities of each team before opening orders."],
  ["Report", "Review orders, returns and any partner settlement against agreed records."],
];

export default function LaunchAStore() {
  return (
    <StudioPage title="Launch a Store · PlotArmour" description="Plan and run an online store or merchandise drop with PlotArmour. For artists, communities and independent brands." path="/launch-a-store" breadcrumb={[{label: "Home", href: "/"}, {label: "Launch a Store", href: "/launch-a-store"}]}>
      <section className="container-wide pb-14 pt-14 md:pb-20 md:pt-20">
        <p className="mono-label mb-5">Storefronts &amp; merchandise drops</p>
        <h1 className="max-w-4xl font-display text-[clamp(2.65rem,6vw,5.5rem)] font-semibold leading-[0.97] tracking-[-0.05em] text-ink">Your story. Your store.</h1>
        <p className="mt-6 max-w-[57ch] text-lg leading-relaxed text-subtle md:text-xl">We’ve run online stores ourselves. Our team brings store technology and garment manufacturing together, so a collection can move from concept to customer without you stitching together the whole process.</p>
        <Link to="/contact?type=store" className="studio-button studio-button-primary mt-8">Tell us about your store <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
      </section>
      <section className="border-t border-[var(--hairline)] py-14 md:py-20" aria-labelledby="audiences">
        <div className="container-wide">
          <h2 id="audiences" className="font-display text-3xl font-semibold text-ink">What are you launching?</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {AUDIENCES.map((a, index) => <article key={a.id} className="surface-panel flex flex-col p-6">
              <p className="mono-label">0{index + 1}</p><h3 className="mt-4 font-display text-2xl font-semibold text-ink">{a.title}</h3>
              <p className="mt-3 grow text-sm leading-relaxed text-subtle">{a.description}</p>
              <Link to={`/contact?type=store&audience=${a.id}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-ink underline underline-offset-4">{a.action} <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            </article>)}
          </div>
        </div>
      </section>
      <section className="container-wide border-t border-[var(--hairline)] py-14 md:py-20" aria-labelledby="store-process">
        <h2 id="store-process" className="font-display text-3xl font-semibold text-ink">From first sample to first order</h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map(([name, detail], i) => <li key={name} className="border-t border-[var(--hairline-strong)] pt-4"><span className="mono-label">0{i+1}</span><h3 className="mt-3 font-display text-xl font-semibold text-ink">{name}</h3><p className="mt-2 text-sm leading-relaxed text-subtle">{detail}</p></li>)}
        </ol>
        <p className="mt-9 max-w-[68ch] text-subtle">Tell us whether you want help running the store or only need us to build it. We agree scope, fees, markets and delivery arrangements before launch. If you only need a bulk production run, see <Link to="/store" className="text-ink underline underline-offset-4">Apparel &amp; Merch</Link>.</p>
      </section>
    </StudioPage>
  );
}
