import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 md:py-40" ref={ref}>
      <div className="container-studio">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">
              About
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8">
              One Ecosystem.
              <br />
              <span className="text-muted-foreground">Infinite Possibilities.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              PlotArmour Studio is not just a service provider. It's an integrated ecosystem 
              where creativity, manufacturing, technology, and growth operate under one roof.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              From ideation to execution, from production to scale—we handle every layer 
              of your brand's physical and digital presence with precision and intent.
            </p>
            
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              {[
                { number: '50K+', label: 'Customers' },
                { number: '1000+', label: 'Daily Orders' },
                { number: '100+', label: 'Partners' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="text-2xl md:text-3xl font-bold mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground tracking-wide uppercase">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
