import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FOUNDERS_OFFICE } from "@/content/studio";
import { LeadershipCards } from "@/components/leadership/LeadershipCard";

export function FoundersOfficeHome() {
  return (
    <>
    <section className="border-t border-[var(--hairline)] pt-20 md:pt-32" aria-labelledby="founders-heading">
      <div className="container-wide">
        <div className="max-w-3xl">
          <h2
            id="founders-heading"
            className="font-display text-[clamp(2.2rem,5.4vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink"
          >
            Built on vision. Sustained by trust.
          </h2>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-subtle">
            A founder-led company supported by a trusted founding and executive team: the Founders' Office.
          </p>
        </div>

        <Link to="/team" className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline">Meet the leadership <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
    <LeadershipCards leaders={FOUNDERS_OFFICE} />
    </>
  );
}
