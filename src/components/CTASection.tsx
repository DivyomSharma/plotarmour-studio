import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Mail, MessageSquare, Users } from 'lucide-react';

export function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 md:py-40 bg-grey-900/50 relative overflow-hidden" ref={ref}>
      {/* Background elements */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)',
        backgroundSize: '80px 80px'
      }} />

      {/* Corner brackets */}
      <div className="absolute top-12 left-12 w-16 h-16 border-l-2 border-t-2 border-grey-800 opacity-40" />
      <div className="absolute top-12 right-12 w-16 h-16 border-r-2 border-t-2 border-grey-800 opacity-40" />
      <div className="absolute bottom-12 left-12 w-16 h-16 border-l-2 border-b-2 border-grey-800 opacity-40" />
      <div className="absolute bottom-12 right-12 w-16 h-16 border-r-2 border-b-2 border-grey-800 opacity-40" />

      <div className="container-studio relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-2 text-grey-500 text-sm tracking-[0.3em] uppercase mb-8">
            <span className="w-2 h-2 bg-grey-600 animate-pulse" />
            System Ready
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
            Let's Build a World
            <br />
            <span className="text-grey-400">Together.</span>
          </h2>

          <p className="text-lg text-grey-400 mb-12 max-w-xl mx-auto">
            Ready to bring your vision to life? We partner with creators, studios,
            and brands who think in systems. No pitches. No waiting. Just execution.
          </p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="mailto:hello@theplotarmour.xyz"
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 border border-foreground bg-foreground text-background font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:bg-transparent hover:text-foreground"
            >
              <Mail className="w-4 h-4" />
              Get in Touch
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="https://wa.me/8744069597"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 border border-grey-600 text-foreground font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:border-foreground hover:bg-grey-900/50"
            >
              <MessageSquare className="w-4 h-4" />
              Quick Chat
            </a>

            <a
              href="/intern"
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 border border-grey-600 text-foreground font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:border-foreground hover:bg-grey-900/50"
            >
              <Users className="w-4 h-4" />
              Join Us
            </a>

            <a
              href="/team"
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 border border-grey-600 text-foreground font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:border-foreground hover:bg-grey-900/50"
            >
              Meet the Team
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
