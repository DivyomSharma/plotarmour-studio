import { motion } from 'framer-motion';
import { HeroScene } from './HeroScene';
import { ArrowRight, Play } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <HeroScene />

      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-[1]" />

      <div className="container-studio relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-grey-400 text-sm tracking-[0.3em] uppercase mb-8">
              <span className="w-2 h-2 bg-grey-500 animate-pulse" />
              PlotArmour Studio
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            We Don't Just Create.
            <br />
            <span className="text-gradient-subtle">We Engineer Worlds.</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-grey-300 max-w-2xl mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            PlotArmour Studio is a game development–led creative studio building IPs,
            systems, and brands through design, technology, and execution.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#about"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 border border-foreground bg-foreground text-background font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:bg-transparent hover:text-foreground"
            >
              <Play className="w-4 h-4" />
              Enter the Studio
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#capabilities"
              className="group inline-flex items-center justify-center px-8 py-4 border border-grey-600 text-foreground font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:border-foreground hover:bg-grey-900/50"
            >
              View Capabilities
              <span className="ml-3 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-4" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* System status indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className="text-[10px] text-grey-500 tracking-[0.4em] uppercase">Scroll to Navigate</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-grey-500 via-grey-600 to-transparent"
          animate={{ scaleY: [1, 1.3, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
