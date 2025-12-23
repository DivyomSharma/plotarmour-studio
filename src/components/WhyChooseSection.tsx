import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const reasons = [
  {
    title: 'All In-House',
    description: 'No outsourcing. Every service from design to delivery happens under one roof.',
  },
  {
    title: 'Scalable Systems',
    description: 'Built to handle 10 orders or 10,000. Infrastructure that grows with you.',
  },
  {
    title: 'Quality Obsessed',
    description: 'Rigorous QC at every stage. We ship only what we would wear ourselves.',
  },
  {
    title: 'Speed to Market',
    description: 'Rapid sampling, fast production, reliable delivery. Time is your advantage.',
  },
];

export function WhyChooseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 md:py-40" ref={ref}>
      <div className="container-studio">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">
              Why PlotArmour
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8">
              Execution Over
              <br />
              <span className="text-muted-foreground">Everything.</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
              Ideas are everywhere. Execution is rare. We built PlotArmour Studio to be the 
              execution engine that transforms vision into reality—reliably, repeatedly, at scale.
            </p>
          </motion.div>

          <div className="space-y-6">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                className="group p-6 border-l-2 border-grey-700 transition-all duration-300 hover:border-foreground hover:pl-8"
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
                <p className="text-muted-foreground">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
