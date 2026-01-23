import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 md:py-40 relative" ref={ref}>
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="container-studio relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-grey-500 text-sm tracking-[0.3em] uppercase mb-6">
              <span className="w-6 h-px bg-grey-600" />
              The Studio Core
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8">
              One Ecosystem.
              <br />
              <span className="text-grey-400">Infinite Worlds.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-lg text-grey-300 leading-relaxed mb-6">
              PlotArmour Studio is a game development studio at its core—operating as an
              umbrella for interconnected creative agencies. We handle end-to-end creation:
              from concept to system to product to scale.
            </p>
            <p className="text-lg text-grey-400 leading-relaxed mb-8">
              This is not a service shop. We build long-term IPs, not one-off projects.
              Every system we create is engineered to evolve, expand, and endure.
            </p>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-grey-800">
              {[
                { number: '03', label: 'Active IPs' },
                { number: '05', label: 'Sub-Studios' },
                { number: '∞', label: 'Worlds Possible' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="text-3xl md:text-4xl font-bold mb-2 text-foreground">{stat.number}</div>
                  <div className="text-xs text-grey-500 tracking-[0.2em] uppercase">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
