import { motion } from 'framer-motion';
import { Briefcase, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] py-16">
      <div className="container-studio relative z-10">
        <div className="mb-12 grid gap-12 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="font-semibold text-white">PlotArmour</span>
              <span className="text-[#86868b]">Studio</span>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-[#86868b]">
              The venture building and innovation engine of PlotArmour Group.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-[#86868b]">Ecosystem</h4>
            <div className="space-y-3">
              {[
                ['PlotArmour Main Site', 'https://theplotarmour.xyz'],
                ['Active Ventures', '#ventures'],
                ['Pipeline', '#pipeline'],
                ['Blueprint Library', '#blueprints'],
                ['Experimental Lab', '#experiments'],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="group flex items-center gap-2 text-sm text-[#86868b] transition-colors duration-300 hover:text-white"
                >
                  <span className="h-1 w-1 bg-white/20 transition-colors group-hover:bg-white" />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-[#86868b]">Contact</h4>
            <div className="space-y-3">
              <a
                href="mailto:hello@theplotarmour.xyz"
                className="group flex items-center gap-3 text-sm text-[#86868b] transition-colors duration-300 hover:text-white"
              >
                <Mail className="h-4 w-4 text-white/40 transition-colors group-hover:text-white" />
                <span>hello@theplotarmour.xyz</span>
              </a>
              <a
                href="/intern"
                className="group flex items-center gap-3 text-sm text-[#86868b] transition-colors duration-300 hover:text-white"
              >
                <Briefcase className="h-4 w-4 text-white/40 transition-colors group-hover:text-white" />
                <span>Builders & Interns</span>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#86868b] md:flex-row">
          <p>{String.fromCharCode(169)} {new Date().getFullYear()} PlotArmour Studio. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500/60" />
            Systems Online
          </p>
        </div>
      </div>
    </footer>
  );
}
