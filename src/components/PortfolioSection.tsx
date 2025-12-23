import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const portfolioItems = [
  { id: 1, label: 'College Merch' },
  { id: 2, label: 'Event Jersey' },
  { id: 3, label: 'Brand Hoodie' },
  { id: 4, label: 'Startup Tees' },
  { id: 5, label: 'Creator Drop' },
  { id: 6, label: 'Community Kit' },
];

export function PortfolioSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="py-32 md:py-40 bg-card" ref={ref}>
      <div className="container-studio">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Work That Speaks.
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {portfolioItems.map((item, i) => (
            <motion.div
              key={item.id}
              className="group relative aspect-square bg-grey-900 border border-border overflow-hidden cursor-pointer"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Placeholder pattern */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 border border-grey-700 rotate-45 transition-transform duration-500 group-hover:rotate-[225deg] group-hover:scale-110" />
              </div>
              
              {/* Label overlay */}
              <div className="absolute inset-0 flex items-end p-6 bg-gradient-to-t from-background/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-sm font-medium tracking-wide">{item.label}</span>
              </div>
              
              {/* Border animation */}
              <div className="absolute inset-0 border border-foreground scale-95 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
