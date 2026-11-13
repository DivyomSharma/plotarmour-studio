import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { OriginTimeline } from "@/components/home/OriginTimeline";
import { ScaleStatement } from "@/components/home/ScaleStatement";
import { FOUNDERS_OFFICE } from "@/content/studio";

const DISCIPLINES = [
  { verb: "Build", body: "Software, apps, SaaS, websites, platforms and games." },
  { verb: "Design", body: "Brands, UI and UX, identities, packaging and creative direction." },
  { verb: "Grow", body: "Marketing, content, SEO, campaigns and community." },
  { verb: "Operate", body: "Automation, business systems, workforce and enterprise tools." },
  { verb: "Make", body: "Apparel, merchandise and physical products, through the Store." },
  { verb: "Launch", body: "Go-to-market, deployment and getting a product in front of people." },
];

export default function About() {
  return (
    <StudioPage
      title="About · PlotArmour"
      description="PlotArmour started as a streetwear store and grew into a company that builds brands, products, technology and ventures. Its story, what it does, and who runs it."
      path="/about"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
      ]}
    >
      <section className="container-wide pb-16 pt-14 md:pb-20 md:pt-24">
        <h1 className="max-w-5xl font-display text-[clamp(2.8rem,8vw,6.5rem)] font-semibold leading-[0.93] tracking-[-0.05em] text-ink">
          We started by selling hoodies. We kept building.
        </h1>
        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-subtle md:text-xl">
          PlotArmour began as an online store with no playbook. Every step after that, from bulk orders for universities
          to client software to companies of our own, came from the same habit: take an idea seriously enough to make it
          real.
        </p>
      </section>

      <OriginTimeline />
      <ScaleStatement />

      <section className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="disciplines-heading">
        <div className="container-wide">
          <h2
            id="disciplines-heading"
            className="max-w-3xl font-display text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink"
          >
            Six kinds of work, one team.
          </h2>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-subtle">
            The Store makes things people wear. The Studio makes everything else. Most projects use more than one of
            these.
          </p>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-[var(--hairline)] sm:grid-cols-2 lg:grid-cols-3">
            {DISCIPLINES.map((d, i) => (
              <li key={d.verb} className="group bg-surface-1 p-7 transition-colors duration-fast hover:bg-surface-2">
                <span className="font-mono text-xs tabular-nums text-subtle">0{i + 1}</span>
                <p className="mt-6 font-display text-3xl font-semibold tracking-[-0.03em] text-ink">{d.verb}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-subtle">{d.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/store" className="studio-button studio-button-secondary">
              The Store <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/capabilities" className="studio-button studio-button-secondary">
              Studio capabilities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="people-heading">
        <div className="container-wide grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div>
            <h2
              id="people-heading"
              className="font-display text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink"
            >
              Run by the people who started it.
            </h2>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-subtle">
              The Founders' Office sets direction across the Store, the Studio and every venture. Interns and fellows
              work directly alongside them.
            </p>
            <Link to="/team" className="studio-button studio-button-primary mt-8">
              Meet the team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {FOUNDERS_OFFICE.map((p) => (
              <li key={p.name} className="flex items-baseline justify-between gap-6 py-5">
                <span className="font-display text-xl font-semibold tracking-[-0.02em] text-ink md:text-2xl">{p.name}</span>
                <span className="text-right text-sm text-subtle">{p.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[var(--hairline)] py-20 md:py-28">
        <div className="container-wide flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <p className="max-w-[20ch] font-display text-[clamp(2.2rem,6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
            One vision. Many builds.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="studio-button studio-button-primary">
              Build with us <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/intern" className="studio-button studio-button-secondary">
              Join as an intern
            </Link>
          </div>
        </div>
      </section>
    </StudioPage>
  );
}
