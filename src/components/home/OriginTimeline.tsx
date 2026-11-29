interface Chapter {
  title: string;
  body: string;
  image: string;
  alt: string;
}

// This is deliberately a compressed origin, not a five-stop scroll narrative.
const CHAPTERS: Chapter[] = [
  { title: "Learned in commerce", body: "An online store made sourcing, pricing, printing, logistics and customer expectations tangible.", image: "/images/origin-1-commerce.webp", alt: "A black streetwear hoodie on a steel rail" },
  { title: "Made it repeatable", body: "Institutional merchandise and creative work turned one-off execution into approvals, delivery and design systems.", image: "/images/origin-2-institutions.webp", alt: "Stacked identical hoodies on a warehouse pallet" },
  { title: "Build connected ventures", body: "Today, the Studio applies that operating knowledge to original products, enterprise software and connected ventures.", image: "/images/origin-5-ecosystem.webp", alt: "Connected spheres representing the venture ecosystem" },
];

export function OriginTimeline() {
  return (
    <section id="story" className="border-t border-[var(--hairline)] py-20 md:py-24" aria-labelledby="story-heading">
      <div className="container-wide">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end lg:gap-16">
          <div className="max-w-2xl">
            <h2 id="story-heading" className="font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">Built through the work, then built to multiply it.</h2>
            <p className="mt-5 max-w-[55ch] text-lg leading-relaxed text-subtle">PlotArmour moved from commerce to systems through real production work. The point was never a single project: it was the capability to make the next one more deliberate.</p>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-[var(--hairline)] sm:grid-cols-3">
            {CHAPTERS.map((chapter) => (
              <li key={chapter.title} className="min-w-0 bg-surface-1 p-3 sm:p-4">
                <img src={chapter.image} alt={chapter.alt} width={640} height={480} loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover" />
                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.025em] text-ink">{chapter.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-subtle">{chapter.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
