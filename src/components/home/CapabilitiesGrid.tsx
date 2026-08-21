import { motion } from "framer-motion";
import { CheckCircle2, Shield, Layers, Cpu, Compass, Activity } from "lucide-react";

interface Capability {
  title: string;
  icon: typeof Shield;
  color: string;
  items: string[];
}

const CAPABILITIES: Capability[] = [
  {
    title: "Brand",
    icon: Compass,
    color: "text-research border-research/20 bg-research/5",
    items: ["Brand Strategy", "Visual Identity", "Art Direction", "Brand Systems"],
  },
  {
    title: "Design",
    icon: Layers,
    color: "text-engineering border-engineering/20 bg-engineering/5",
    items: ["UI/UX Design", "Product Design", "Web Design", "Design Systems"],
  },
  {
    title: "Engineering",
    icon: Cpu,
    color: "text-operations border-operations/20 bg-operations/5",
    items: ["Websites & Web Apps", "SaaS Platforms", "Internal Tools", "E-commerce & PWAs"],
  },
  {
    title: "Growth",
    icon: Activity,
    color: "text-experiments border-experiments/20 bg-experiments/5",
    items: ["Digital Marketing", "Social Media & SEO", "Content Campaigns", "Performance Growth"],
  },
  {
    title: "Intelligence",
    icon: Shield,
    color: "text-ai border-ai/20 bg-ai/5",
    items: ["AI Agents", "Workflow Automation", "AI Integration", "Data Systems"],
  },
];

export function CapabilitiesGrid() {
  return (
    <section className="border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="capabilities-heading">
      <div className="container-wide">
        <div className="max-w-2xl">
          <p className="mono-label">STUDIO CAPABILITIES</p>
          <h2 id="capabilities-heading" className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
            We build the things businesses run on.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-subtle">
            PlotArmour Studio combines strategic brand building, software engineering, and artificial intelligence into a single execution layer.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CAPABILITIES.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 hover:border-[var(--hairline-strong)] transition-colors duration-standard"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`grid h-8 w-8 place-items-center rounded-md border ${cap.color}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-ink">{cap.title}</h3>
                </div>
                <ul className="mt-6 space-y-3 flex-1">
                  {cap.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-subtle leading-snug">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-white/20 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
