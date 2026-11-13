import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AVAILABILITY_LABEL, STAGE_LABEL, VENTURES, VENTURE_PIPELINE } from "@/content/studio";
import { accentVar } from "@/lib/utils";

/** Cover art per venture. Ventures without art fall back to a tinted mark tile. */
const COVERS: Record<string, { src: string; alt: string }> = {
  verity: { src: "/images/venture-verity.webp", alt: "A tablet with an abstract operations dashboard on a factory workbench" },
  convoke: { src: "/images/venture-convoke.webp", alt: "An empty lecture amphitheatre lit by one warm beam" },
  candor: { src: "/images/venture-candor.webp", alt: "Two overlapping glass speech bubbles refracting violet light" },
  battalion: { src: "/images/venture-battalion.webp", alt: "A tactical game figurine on a topographic terrain map" },
  keystone: { src: "/images/venture-keystone.webp", alt: "A keystone locked at the top of a stone arch" },
  neki: { src: "/images/venture-neki.webp", alt: "Two hands passing a small glowing light" },
  relay: { src: "/images/venture-relay.webp", alt: "A chain of glowing chat bubbles rising from a phone" },
  sooth: { src: "/images/venture-sooth.webp", alt: "A ceramic cup on a soft linen duvet in morning light" },
};

const RADIUS = 38;
const point = (i: number, n: number) => {
  const a = (-90 + (i * 360) / n) * (Math.PI / 180);
  return { x: 50 + RADIUS * Math.cos(a), y: 50 + RADIUS * Math.sin(a) };
};

export function VentureUniverse() {
  const reduce = useReducedMotion();
  const [activeSlug, setActiveSlug] = useState(
    VENTURES.find((v) => v.slug === "verity")?.slug ?? VENTURES[0].slug,
  );
  const active = VENTURES.find((v) => v.slug === activeSlug) ?? VENTURES[0];
  const stageIndex = VENTURE_PIPELINE.findIndex((s) => s.id === active.stage);
  const cover = COVERS[active.slug];

  return (
    <section id="ventures" className="border-t border-[var(--hairline)] py-20 md:py-32" aria-labelledby="ventures-heading">
      <div className="container-wide">
        <div className="max-w-3xl">
          <h2
            id="ventures-heading"
            className="font-display text-[clamp(2.2rem,5.4vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink"
          >
            Different problems. One building philosophy.
          </h2>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-subtle">
            {VENTURES.length} ventures across technology, commerce, communities, human connection and entertainment.
            Each stage is stated plainly: what is being built, what is still being researched.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
          {/* Constellation */}
          <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="var(--hairline)" strokeWidth="0.25" strokeDasharray="0.6 1.4" />
              {VENTURES.map((v, i) => {
                const p = point(i, VENTURES.length);
                const on = v.slug === active.slug;
                return (
                  <line
                    key={v.slug}
                    x1="50"
                    y1="50"
                    x2={p.x}
                    y2={p.y}
                    stroke={on ? accentVar[v.accent] : "var(--hairline-strong)"}
                    strokeWidth={on ? 0.45 : 0.2}
                    strokeDasharray={on ? "1.4 1.2" : undefined}
                  >
                    {on && !reduce ? (
                      <animate attributeName="stroke-dashoffset" from="2.6" to="0" dur="1.1s" repeatCount="indefinite" />
                    ) : null}
                  </line>
                );
              })}
            </svg>

            <div className="absolute left-1/2 top-1/2 grid h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[var(--hairline-strong)] bg-surface-1">
              <img src="/logo-mark.png" alt="" aria-hidden="true" className="h-[38%] w-auto" />
            </div>

            <ul>
              {VENTURES.map((v, i) => {
                const p = point(i, VENTURES.length);
                const on = v.slug === active.slug;
                return (
                  <li
                    key={v.slug}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  >
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-controls="venture-panel"
                      aria-label={`${v.name}, ${v.domain}`}
                      onClick={() => setActiveSlug(v.slug)}
                      onMouseEnter={() => setActiveSlug(v.slug)}
                      onFocus={() => setActiveSlug(v.slug)}
                      className="group flex flex-col items-center gap-1.5 rounded-md p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <span
                        className="grid h-11 w-11 place-items-center rounded-full border bg-surface-0 font-mono text-[11px] font-semibold text-ink transition-[transform,box-shadow,border-color] duration-200 group-hover:scale-110 sm:h-14 sm:w-14 sm:text-xs"
                        style={{
                          borderColor: on ? accentVar[v.accent] : "var(--hairline-strong)",
                          boxShadow: on ? `0 0 0 4px color-mix(in srgb, ${accentVar[v.accent]} 22%, transparent)` : "none",
                        }}
                      >
                        {v.mark}
                      </span>
                      <span className={`text-[10px] font-medium sm:text-xs ${on ? "text-ink" : "text-subtle"}`}>{v.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Detail panel */}
          <div id="venture-panel" aria-live="polite" className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.slug}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ type: "spring", stiffness: 420, damping: 38 }}
                className="overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-surface-1"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-surface-0">
                  {cover ? (
                    <img src={cover.src} alt={cover.alt} width={1400} height={933} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <div
                      className="grid h-full w-full place-items-center"
                      style={{
                        background: `radial-gradient(80% 100% at 20% 0%, color-mix(in srgb, ${accentVar[active.accent]} 38%, transparent), transparent 70%), var(--surface-1)`,
                      }}
                    >
                      <span className="font-display text-[5.5rem] font-semibold tracking-[-0.05em] text-ink/90">{active.mark}</span>
                    </div>
                  )}
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>

                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink">{active.name}</h3>
                    <span className="text-sm text-subtle">{active.domain}</span>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-ink/85">{active.thesis}</p>

                  <div className="mt-6 flex items-center gap-1.5" aria-hidden="true">
                    {VENTURE_PIPELINE.map((s, i) => (
                      <span
                        key={s.id}
                        className="h-1.5 flex-1 rounded-full"
                        style={{ backgroundColor: i <= stageIndex ? accentVar[active.accent] : "var(--surface-2)" }}
                      />
                    ))}
                  </div>
                  <p className="mt-2.5 text-sm text-subtle">
                    Stage {stageIndex + 1} of {VENTURE_PIPELINE.length}: {STAGE_LABEL[active.stage]}. {AVAILABILITY_LABEL[active.availability]}.
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {active.focus.slice(0, 4).map((f) => (
                      <li key={f} className="rounded-full border border-[var(--hairline-strong)] px-3 py-1 text-xs text-ink/80">
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={active.canonicalPath}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline"
                  >
                    Open {active.name}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
