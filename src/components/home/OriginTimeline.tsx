import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface Chapter {
  numeral: string;
  title: string;
  body: string;
  /** Plate art. Optional until the image exists; the numeral plate stands in. */
  image?: string;
  alt: string;
}

const CHAPTERS: Chapter[] = [
  {
    numeral: "I",
    title: "The commerce experiment",
    body: "It began with an online store, streetwear and apparel. Product design, sourcing, pricing, printing, logistics and customers, learned from scratch with no playbook.",
    image: "/images/origin-1-commerce.webp",
    alt: "A black streetwear hoodie on a steel rail",
  },
  {
    numeral: "II",
    title: "Building for organisations",
    body: "Custom merchandise grew into institutional orders for universities, schools, societies, events and teams. Bulk production, approvals and delivery became the daily work.",
    image: "/images/origin-2-institutions.webp",
    alt: "Stacked identical hoodies on a warehouse pallet",
  },
  {
    numeral: "III",
    title: "The creative studio",
    body: "Brand identity, graphic design, UI/UX, websites and applications. PlotArmour Studio emerged as a creative and technology capability of its own.",
    image: "/images/origin-3-studio.webp",
    alt: "Brand swatch cards fanned on a dark surface",
  },
  {
    numeral: "IV",
    title: "Building technology products",
    body: "Beyond individual projects: original products and reusable foundations in enterprise software, artificial intelligence, community platforms and business automation.",
    image: "/images/origin-4-technology.webp",
    alt: "Macro of a circuit board with one glowing trace",
  },
  {
    numeral: "V",
    title: "The venture ecosystem",
    body: "A set of connected ventures, each exploring a different problem. A place where ideas are researched, tested, designed, built and grown into independent products.",
    image: "/images/origin-5-ecosystem.webp",
    alt: "Eight tinted spheres linked to a central sphere like a constellation",
  },
];

function Plate({ chapter, index }: { chapter: Chapter; index: number }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-surface-1">
      {chapter.image ? (
        <img
          src={chapter.image}
          alt={chapter.alt}
          width={960}
          height={1200}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          className="grid h-full w-full place-items-center"
          style={{ background: "radial-gradient(120% 80% at 30% 20%, rgba(250,250,250,0.10), transparent 60%)" }}
          role="img"
          aria-label={chapter.alt}
        >
          <span className="font-display text-[clamp(7rem,18vw,13rem)] font-semibold leading-none tracking-[-0.06em] text-ink/90">
            {chapter.numeral}
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/80">
          Chapter {index + 1} of {CHAPTERS.length}
        </span>
      </div>
    </div>
  );
}

export function OriginTimeline() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="story" className="border-t border-[var(--hairline)] py-20 md:py-32" aria-labelledby="story-heading">
      <div className="container-wide">
        <div className="max-w-3xl">
          <h2
            id="story-heading"
            className="font-display text-[clamp(2.2rem,5.4vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink"
          >
            Not built around one idea. Built to create many.
          </h2>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-subtle">
            PlotArmour started with an experiment in commerce. It grew through merchandise, creative work and
            software into a set of connected ventures. Commerce taught us execution, creative work taught us how
            to communicate, and technology taught us to turn processes into systems.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-20">
          {/* Sticky plate, desktop only — each chapter carries its own plate on phones. */}
          <div className="relative hidden lg:block">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12 }}
                  transition={{ type: "spring", stiffness: 380, damping: 36 }}
                >
                  <Plate chapter={CHAPTERS[active]} index={active} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <ol className="relative">
            <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-0 hidden w-px bg-[var(--hairline)] md:block" />
            {CHAPTERS.map((chapter, i) => (
              <li
                key={chapter.title}
                data-index={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className="relative pb-16 md:pl-12 lg:min-h-[62vh] lg:pb-24"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-2 hidden h-[23px] w-[23px] place-items-center rounded-full border bg-surface-0 transition-colors duration-300 md:grid ${
                    i === active ? "border-ink" : "border-[var(--hairline-strong)]"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full transition-colors duration-300 ${i === active ? "bg-ink" : "bg-surface-2"}`}
                  />
                </span>
                <div className="mb-6 lg:hidden">
                  <Plate chapter={chapter} index={i} />
                </div>
                <h3
                  className={`font-display text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.05] tracking-[-0.03em] transition-colors duration-300 ${
                    i === active ? "text-ink" : "text-ink/45"
                  }`}
                >
                  {chapter.title}
                </h3>
                <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-subtle">{chapter.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
