import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { BlueprintCard } from "@/components/work/Blueprints";
import { DEPARTMENTS, READINESS_NOTE } from "@/content/departments";
import { BLUEPRINTS } from "@/content/workListings";
import { whatsappLink } from "@/content/contact";
import NotFound from "./NotFound";

export default function ServiceDepartment() {
  const { slug } = useParams();
  const department = DEPARTMENTS.find((d) => d.slug === slug);
  if (!department) return <NotFound />;
  const blueprints = BLUEPRINTS.filter((b) => b.category === department.name);

  return (
    <StudioPage
      title={`${department.name} services · PlotArmour`}
      description={`PlotArmour ${department.name.toLowerCase()}: ${department.purpose} ${department.groups.map((g) => g.title).join(", ")}.`}
      path={`/services/${department.slug}`}
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: department.name, href: `/services/${department.slug}` },
      ]}
    >
      <section className="container-wide grid gap-10 pb-16 pt-14 md:pt-20 lg:grid-cols-2 lg:items-center">
        <div>
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
            {department.name}
          </h1>
          <p className="mt-5 text-xl leading-snug text-ink">{department.purpose}</p>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-subtle">{department.intro}</p>
          <a href={whatsappLink(`Hi PlotArmour, I want to discuss ${department.name} services.`)} target="_blank" rel="noopener noreferrer" className="studio-button studio-button-primary mt-8">
            Discuss {department.name.toLowerCase()} work
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <img src={`/images/work/${department.cover}.webp`} alt="" width={768} height={512} className="w-full rounded-lg border border-[var(--hairline)] object-cover" />
      </section>

      <section className="container-wide pb-16" aria-label={`${department.name} capabilities`}>
        {department.groups.map((group) => (
          <div key={group.title} className="grid gap-5 border-t border-[var(--hairline-strong)] py-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink">{group.title}</h2>
              <p className="mt-2 text-sm text-ink">{group.readiness}</p>
              <p className="mt-1 text-sm text-subtle">{READINESS_NOTE[group.readiness]}</p>
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {group.items.map((item) => (
                <li key={item} className="border-b border-[var(--hairline)] py-3 text-[15px] leading-relaxed text-subtle">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {blueprints.length > 0 && (
        <section className="container-wide pb-16" aria-labelledby="department-blueprints">
          <h2 id="department-blueprints" className="font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
            {department.name} blueprints
          </h2>
          <p className="mt-3 text-base text-subtle">Examples of what we can scope. These are not past client projects.</p>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blueprints.map((b) => (
              <BlueprintCard key={b.slug} blueprint={b} />
            ))}
          </ul>
        </section>
      )}

      <nav className="container-wide pb-24" aria-label="Other departments">
        <ul className="flex flex-wrap gap-2 border-t border-[var(--hairline)] pt-8">
          {DEPARTMENTS.filter((d) => d.slug !== department.slug).map((d) => (
            <li key={d.slug}>
              <Link to={`/services/${d.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-[var(--hairline)] bg-surface-1 px-4 text-sm text-subtle transition-colors duration-fast hover:border-[var(--hairline-strong)] hover:text-ink">
                {d.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </StudioPage>
  );
}
