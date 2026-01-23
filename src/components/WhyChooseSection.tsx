import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Layers, Zap, Shield, Globe } from 'lucide-react';

const reasons = [
  {
    icon: Layers,
    title: 'Full-Stack Studio',
    description: 'Concept to product. Design to code. IP to scale. Everything under one roof.',
  },
  {
    icon: Zap,
    title: 'System-Driven',
    description: 'We build production pipelines, not just products. Infrastructure that compounds.',
  },
  {
    icon: Shield,
    title: 'Long-Term Vision',
    description: 'We invest in IPs and partnerships. Not one-off projects, but evolving worlds.',
  },
  {
    icon: Globe,
    title: 'Agency Network',
    description: 'Multiple specialized studios working as one. Expertise without silos.',
  },
];

export function WhyChooseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 md:py-40 relative" ref={ref}>
      <div className="container-studio">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-grey-500 text-sm tracking-[0.3em] uppercase mb-6">
              <span className="w-6 h-px bg-grey-600" />
              Why PlotArmour
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8">
              Systems Over
              <br />
              <span className="text-grey-400">Shortcuts.</span>
            </h2>
            <p className="text-lg text-grey-400 leading-relaxed max-w-md">
              We're not an agency that takes briefs. We're a studio that builds ecosystems.
              Every world we create is engineered to evolve, expand, and endure.
            </p>
          </motion.div>

          <div className="space-y-4">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                className="group flex gap-5 p-6 border border-grey-800 bg-grey-900/20 transition-all duration-300 hover:border-grey-600 hover:bg-grey-900/40"
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex-shrink-0">
                  <reason.icon className="w-6 h-6 text-grey-500 group-hover:text-foreground transition-colors" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{reason.title}</h3>
                  <p className="text-sm text-grey-400">{reason.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
