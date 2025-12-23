import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const audiences = [
  'Colleges',
  'Startups',
  'Creators',
  'Businesses',
  'Events',
  'Communities',
];

export function AudienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 md:py-40" ref={ref}>
      <div className="container-studio">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">
            Who We Serve
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Built For Builders.
          </h2>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {audiences.map((audience, i) => (
            <motion.div
              key={audience}
              className="group px-8 py-4 border border-grey-700 transition-all duration-300 hover:border-foreground hover:bg-foreground cursor-default"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-lg font-medium tracking-wide transition-colors duration-300 group-hover:text-background">
                {audience}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
