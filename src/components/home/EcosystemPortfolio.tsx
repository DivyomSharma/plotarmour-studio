import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CORE_ECOSYSTEM, EMERGING_ECOSYSTEM, type EcosystemEntry } from "@/content/ecosystem";

/** Text and navigation are the primary ecosystem map, independent of WebGL or scrolling effects. */
export function EcosystemAction({ href, label, primary = false }: { href: string; label: string; primary?: boolean }) {
  const external = href.startsWith("https://");
  const className = primary ? "studio-button studio-button-primary" : "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4 hover:text-ink/80";
  return external ? <a href={href} className={className}>{label}<ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a> :
    <Link to={href} className={className}>{label}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>;
}

function ChapterGraphic({ entry }: { entry: EcosystemEntry }) {
  const steps = entry.story?.steps ?? [];
  return (
    <div className="relative min-w-0 overflow-hidden border-y border-[var(--hairline-strong)] bg-surface-1 px-5 py-8 md:px-8 md:py-12" aria-label={entry.name + " illustrative process, not a product screen"}>
      <div className="flex items-center justify-between gap-3"><p className="mono-label">Illustrative process</p><p className="font-mono text-[11px] text-subtle">{entry.mark}</p></div>
      {entry.id === "keystone" || entry.id === "verity" ? (
        <ol className="mt-8 space-y-2">
          {steps.map((step,i) => <li key={step} className="grid grid-cols-[2.3rem_minmax(0,1fr)] items-center gap-3 border border-[var(--hairline)] bg-surface-0 px-4 py-3 md:px-5 md:py-4"><span className="font-mono text-[11px] text-subtle">0{i+1}</span><span className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink md:text-3xl">{step}</span></li>)}
        </ol>
      ) : (
        <ol className="mt-8 grid grid-cols-2 gap-px border border-[var(--hairline)] bg-[var(--hairline)]">
          {steps.map((step,i) => <li key={step} className="min-w-0 bg-surface-0 p-4 md:p-6"><span className="font-mono text-[11px] text-subtle">0{i+1}</span><p className="mt-5 break-words font-display text-lg font-semibold tracking-[-0.02em] text-ink md:text-2xl">{step}</p></li>)}
        </ol>
      )}
      <p className="mt-4 text-xs leading-relaxed text-subtle">Conceptual sequence · scope and delivery readiness vary.</p>
    </div>
  );
}

function StoryChapter({ entry, index }: { entry: EcosystemEntry; index: number }) {
  const story = entry.story;
  if (!story) return null;
  return (
    <article id={entry.id} aria-labelledby={`brand-${entry.id}`} className="scroll-mt-28 border-b border-[var(--hairline-strong)] py-16 md:py-24">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className="mono-label">Chapter 0{index+1} / {entry.role}</p>
        <p className="max-w-[50ch] text-xs leading-relaxed text-subtle">{entry.readiness}</p>
      </div>
      <h3 id={`brand-${entry.id}`} className="mt-6 break-words font-display text-[clamp(3rem,8.5vw,7.2rem)] font-semibold leading-[0.9] tracking-[-0.065em] text-ink">{entry.name}</h3>
      <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div className={index % 2 ? "lg:order-2" : ""}>
          <h4 className="max-w-[22ch] font-display text-[clamp(1.9rem,4.2vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">{story.headline}</h4>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-subtle md:text-lg">{entry.description}</p>
          <div className="mt-7 border-l border-[var(--hairline-strong)] pl-4 md:pl-5">
            <p className="mono-label">In this example</p>
            <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-subtle md:text-base">{story.example}</p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-ink" aria-label={entry.name + " focus"}>
            {entry.focus.map(focus => <li key={focus} className="inline-flex items-center gap-2"><span className="h-1 w-1 shrink-0 rounded-full bg-[var(--hairline-strong)]" aria-hidden="true"/>{focus}</li>)}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
            <EcosystemAction {...entry.action} primary />
            {entry.secondary && <EcosystemAction {...entry.secondary} />}
            {entry.id === "store" && <EcosystemAction href="/contact?type=store" label="Enquire about a managed launch"/>}
          </div>
        </div>
        <div className={index % 2 ? "lg:order-1" : ""}><ChapterGraphic entry={entry}/></div>
      </div>
    </article>
  );
}

export function EcosystemPortfolio({ opening = true }: { opening?: boolean }) {
  return (
    <section id="ventures" className="border-t border-[var(--hairline)] py-16 md:py-24" aria-labelledby="ecosystem-heading">
      <div className="container-wide">
        {opening ? (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.58fr)] lg:items-end">
            <div><p className="mono-label">The PlotArmour ecosystem</p><h2 id="ecosystem-heading" className="mt-4 max-w-[19ch] font-display text-[clamp(2.2rem,5.6vw,4.6rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-ink">A business in motion. One connected ecosystem.</h2></div>
            <p className="max-w-[56ch] text-base leading-relaxed text-subtle md:text-lg">PlotArmour brings advisory, technology, people, procurement and commerce together for businesses in transition and growth. Each capability can be explored independently. We combine them only where the work calls for it.</p>
          </div>
        ) : <h2 id="ecosystem-heading" className="font-display text-2xl font-semibold text-ink">Explore the core ecosystem</h2>}

        <nav aria-label="Jump directly to a core venture" className="mt-8 border-y border-[var(--hairline-strong)]">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {CORE_ECOSYSTEM.map(entry => (
              <li key={entry.id} className="min-w-0 border-b border-[var(--hairline)] lg:border-b-0">
                <a href={`#${entry.id}`} className="flex min-h-16 items-center justify-between gap-2 px-3 py-3 text-sm font-medium text-ink hover:bg-surface-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink md:px-4">
                  <span>{entry.name}</span><ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-subtle"/>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10 grid items-start gap-5 border-b border-[var(--hairline)] pb-9 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] lg:gap-12">
          <div><p className="mono-label">One possible journey · Not a client case</p><h3 className="mt-3 max-w-[25ch] font-display text-2xl font-semibold tracking-[-0.03em] text-ink md:text-3xl">An established manufacturer prepares for its next stage.</h3></div>
          <p className="max-w-[65ch] text-base leading-relaxed text-subtle">Imagine a family business passing more responsibility to the next generation, adding capacity and considering a new sales channel. The six chapters below show how the capabilities could connect. In practice, start with the priority problem and use only the relevant capability; there is no fixed package or promise of cross-product integration.</p>
        </div>
        {CORE_ECOSYSTEM.map((entry,index) => <StoryChapter key={entry.id} entry={entry} index={index}/>)}
        {opening && <Link to="/ventures" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline underline-offset-4">View the full ecosystem <ArrowRight aria-hidden="true" className="h-4 w-4"/></Link>}
      </div>
    </section>
  );
}

export function EmergingEcosystem() {
  return <section className="border-t border-[var(--hairline)] py-14 md:py-20" aria-labelledby="emerging-heading">
    <div className="container-wide">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:items-start">
        <div><p className="mono-label">What we are exploring</p><h2 id="emerging-heading" className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">Beyond the current work.</h2>
          <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-subtle">Early ideas are distinct from the core offerings. No commercial availability is claimed.</p>
        </div>
        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {EMERGING_ECOSYSTEM.map(entry => <article key={entry.id} className="grid gap-3 py-5 sm:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)]">
            <div><p className="mono-label">{entry.readiness}</p><h3 className="mt-2 font-display text-2xl font-semibold text-ink">{entry.name}</h3><p className="mt-1 text-sm text-subtle">{entry.role}</p></div>
            <div><p className="text-sm leading-relaxed text-subtle">{entry.description}</p><EcosystemAction {...entry.action}/></div>
          </article>)}
        </div>
      </div>
    </div>
  </section>;
}
