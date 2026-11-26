import { Linkedin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Leader } from "@/content/studio";

const spring = { type: "spring", stiffness: 260, damping: 30 } as const;
const fan = [-3, -1, 1, 3];

function Card({ leader, index }: { leader: Leader; index: number }) {
  const reduce = useReducedMotion();
  // `initial={false}` keeps cards visible in prerendered HTML and without JS;
  // the entrance is a transform-only settle that never hides content.
  return (
    <motion.article
      initial={false}
      whileInView={reduce ? undefined : { x: [fan[index % 4] * -14, 0], y: [36, 0], rotate: [fan[index % 4], 0] }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.39, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
      className="mx-auto w-full max-w-[380px]"
    >
      <motion.div
        whileHover={reduce ? undefined : { y: -6 }}
        whileTap={reduce ? undefined : { scale: 0.98 }}
        transition={spring}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface-1 transition-colors duration-200 hover:border-white/25 focus-within:border-white/40"
      >
        <div className="aspect-[4/5] overflow-hidden">
          <img
            src={`/images/leadership/${leader.slug}.webp`}
            alt={`Portrait of ${leader.name}`}
            width={800}
            height={1000}
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
          />
        </div>
        <div className="flex flex-1 items-center justify-between gap-3 border-t border-white/10 p-5">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-ink">{leader.name}</h3>
            <p className="mt-1 text-sm text-subtle">{leader.title}</p>
          </div>
          {leader.linkedin ? (
            <a
              href={leader.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${leader.name} on LinkedIn (opens in a new tab)`}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-subtle transition-colors duration-200 after:absolute after:inset-0 after:content-[''] hover:text-ink group-hover:border-white/25 group-hover:text-ink"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </motion.div>
    </motion.article>
  );
}

export function LeadershipCards({ leaders }: { leaders: readonly Leader[] }) {
  return (
    <section className="py-20 md:py-28" aria-labelledby="leadership-heading">
      <div className="container-wide">
        <p className="mono-label">Leadership</p>
        <h2 id="leadership-heading" className="mt-4 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink">
          The people running PlotArmour.
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.map((leader, index) => (
            <Card key={leader.slug} leader={leader} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
