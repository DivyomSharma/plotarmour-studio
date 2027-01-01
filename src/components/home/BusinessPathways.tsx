import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { EcosystemAction } from "./EcosystemPortfolio";
import { getEcosystemEntry } from "@/content/ecosystem";

const INFLECTIONS = [
  ["A new generation is stepping in", "Protect the relationships and operating knowledge you already have, while improving visibility, delegation and decision-making.", "/contact?type=keystone"],
  ["Growth is making the business harder to run", "Find the constraints in people, material, approvals or capacity before selecting an intervention.", "/contact?type=keystone"],
  ["Margins are tightening or expansion is on the table", "Understand the operating baseline, procurement, market and delivery dependencies before adding cost.", "/contact?type=keystone"],
] as const;
const BUYING_PATHS = [
  ["Digitise a factory or service workflow", "Verity", getEcosystemEntry("verity").secondary!.href],
  ["Build a website, app or integration", "Studio", "/contact?type=website"],
  ["Order garments, workwear or gifts", "Merch", getEcosystemEntry("merch").secondary!.href],
  ["Launch an artist or brand store", "Store", getEcosystemEntry("store").href],
  ["Automate enquiries or follow-ups", "Studio / Relay", "/services/automation"],
  ["Add services under your own brand", "Partnerships", "/partnerships"],
] as const;

export function BusinessPathways() {
  return <section id="business-pathways" aria-labelledby="pathways-heading" className="border-t border-[var(--hairline)] py-16 md:py-24">
    <div className="container-wide">
      <p className="mono-label">Find your starting point</p>
      <h2 id="pathways-heading" className="mt-4 max-w-[20ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">Where are you in your business journey?</h2>
      <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-subtle">Start with a change you need, or go straight to a specific capability. There is no requirement to use the whole ecosystem.</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div><h3 className="mono-label">At a business inflection point</h3><ol className="mt-4 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {INFLECTIONS.map(([title,body,href],i)=><li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-6"><span className="font-mono text-xs text-subtle">0{i+1}</span><div><h4 className="font-display text-xl font-semibold text-ink">{title}</h4><p className="mt-2 max-w-[55ch] text-sm leading-relaxed text-subtle">{body}</p><EcosystemAction href={href} label="Discuss with Keystone"/></div></li>)}
        </ol></div>
        <div><h3 className="mono-label">Already know what you need?</h3><ul className="mt-4 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {BUYING_PATHS.map(([label,brand,href])=><li key={label} className="py-4"><p className="text-xs text-subtle">{brand}</p><EcosystemAction href={href} label={label}/></li>)}
        </ul></div>
      </div>
      <div className="mt-9 flex flex-wrap gap-4"><Link to="/solutions" className="studio-button studio-button-secondary">Browse solutions <ArrowRight aria-hidden="true" className="h-4 w-4"/></Link><Link to="/industries" className="studio-button studio-button-secondary">Explore industries <ArrowRight aria-hidden="true" className="h-4 w-4"/></Link></div>
    </div>
  </section>;
}
