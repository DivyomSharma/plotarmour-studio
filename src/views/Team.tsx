import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { LeadershipCards } from "@/components/leadership/LeadershipCard";
import { FOUNDERS_OFFICE } from "@/content/studio";

export default function Team() {
  return (
    <StudioPage title="Team · PlotArmour" description="Meet the Founders’ Office and leadership of PlotArmour." path="/team" breadcrumb={[{label:"Home",href:"/"},{label:"Team",href:"/team"}]}>
      <section className="container-wide py-14 md:py-20">
        <p className="mono-label">Team</p>
        <h1 className="max-w-4xl font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">The builders behind the work.</h1>
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-subtle">PlotArmour is founder-led. The leadership team brings together strategy, finance, operations and delivery. Project teams are scoped to each engagement.</p>
      </section>
      <h2 className="sr-only">Founders’ Office</h2>
      <LeadershipCards leaders={FOUNDERS_OFFICE} />
      <section className="container-wide border-t border-[var(--hairline)] py-16">
        <h2 className="font-display text-2xl font-semibold text-ink">Work with us.</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/contact" className="studio-button studio-button-primary">Discuss a project <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/intern" className="studio-button studio-button-secondary">Internship programme</Link>
        </div>
      </section>
    </StudioPage>
  );
}
