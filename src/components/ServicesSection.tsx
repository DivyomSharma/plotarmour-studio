import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Gamepad2, Palette, Code2, Megaphone, Factory } from 'lucide-react';

const capabilities = [
  {
    icon: Gamepad2,
    name: 'Game Development',
    subtitle: 'Core Creation Engine',
    description: 'From concept to launch—game design, engine development, narrative systems, and IP creation. We build worlds that players inhabit.',
    features: ['Game Design', 'Engine Work', 'IP Development', 'Narrative Systems'],
  },
  {
    icon: Palette,
    name: 'Creative Design',
    subtitle: 'Visual & Brand Systems',
    description: 'Brand identity, world-building, character design, UI/UX, and visual language systems. Every pixel carries intention.',
    features: ['Brand Identity', 'World Building', 'Character Design', 'UI/UX Systems'],
  },
  {
    icon: Code2,
    name: 'Technology',
    subtitle: 'Digital Infrastructure',
    description: 'Web platforms, mobile applications, backend systems, and custom tools. Technology as the foundation of scale.',
    features: ['Web Platforms', 'Mobile Apps', 'Backend Systems', 'Custom Tools'],
  },
  {
    icon: Megaphone,
    name: 'Marketing',
    subtitle: 'Growth & Strategy',
    description: 'Digital marketing, brand strategy, content systems, and audience growth. Building reach with precision and data-driven intent.',
    features: ['Brand Strategy', 'Content Marketing', 'Social Media', 'Growth Analytics'],
  },
  {
    icon: Factory,
    name: 'Manufacturing',
    subtitle: 'Production & Supply',
    description: 'End-to-end product manufacturing, from sourcing and prototyping to production and fulfillment. Physical products that match the vision.',
    features: ['Product Sourcing', 'Prototyping', 'Quality Control', 'Fulfillment'],
  },
];

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="capabilities" className="py-32 md:py-40 bg-grey-900/50 relative" ref={ref}>
      {/* Technical corner markers */}
      <div className="absolute top-8 left-8 w-8 h-8 border-l border-t border-grey-800 opacity-50" />
      <div className="absolute top-8 right-8 w-8 h-8 border-r border-t border-grey-800 opacity-50" />
      <div className="absolute bottom-8 left-8 w-8 h-8 border-l border-b border-grey-800 opacity-50" />
      <div className="absolute bottom-8 right-8 w-8 h-8 border-r border-b border-grey-800 opacity-50" />

      <div className="container-studio">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-3 text-grey-500 text-sm tracking-[0.3em] uppercase mb-6">
            <span className="w-2 h-2 bg-grey-600" />
            Capabilities
            <span className="w-2 h-2 bg-grey-600" />
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Five Pillars. One Vision.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 lg:gap-8">
          {capabilities.map((capability, i) => (
            <motion.div
              key={capability.name}
              className="group relative p-8 lg:p-10 border border-grey-800 bg-background/50 backdrop-blur-sm transition-all duration-500 hover:border-grey-600 hover:bg-grey-900/30"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-grey-600 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Index number */}
              <span className="inline-block text-grey-600 text-xs tracking-[0.3em] uppercase mb-6">
                0{i + 1}
              </span>

              {/* Icon */}
              <div className="mb-6">
                <capability.icon className="w-8 h-8 text-grey-400 group-hover:text-foreground transition-colors duration-300" strokeWidth={1.5} />
              </div>

              <h3 className="text-2xl lg:text-3xl xl:text-xl font-bold mb-2">{capability.name}</h3>
              <p className="text-grey-500 text-sm tracking-wide uppercase mb-6">
                {capability.subtitle}
              </p>

              <p className="text-grey-400 leading-relaxed mb-8">
                {capability.description}
              </p>

              <ul className="space-y-3">
                {capability.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm text-grey-300">
                    <span className="w-1 h-1 bg-grey-500 mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
