import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    name: 'Suruchi',
    subtitle: 'Manufacturing & Printing',
    description: 'Custom apparel production, bulk orders, college and event merchandise, sampling, and rigorous quality control. End-to-end manufacturing built for scale.',
    features: ['Custom Apparel', 'Bulk Production', 'Event Merch', 'Quality Control'],
  },
  {
    name: 'Aryn',
    subtitle: 'Design & Development',
    description: 'Brand identity systems, merchandise design, UI/UX, websites, mobile apps, and digital products. Visual language that commands attention.',
    features: ['Brand Identity', 'Merch Design', 'Web & Mobile', 'Digital Products'],
  },
  {
    name: 'Elev8',
    subtitle: 'Marketing & Growth',
    description: 'Social media strategy, campaign execution, content creation, community building, and brand growth. Visibility that converts.',
    features: ['Social Strategy', 'Campaigns', 'Content', 'Community'],
  },
];

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 md:py-40 bg-card" ref={ref}>
      <div className="container-studio">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">
            Core Verticals
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Three Pillars. One Mission.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.name}
              className="group relative p-8 lg:p-10 border border-border bg-background transition-all duration-500 hover:border-grey-500"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-grey-500 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              <span className="inline-block text-muted-foreground text-xs tracking-[0.2em] uppercase mb-4">
                0{i + 1}
              </span>
              
              <h3 className="text-2xl lg:text-3xl font-bold mb-2">{service.name}</h3>
              <p className="text-muted-foreground text-sm tracking-wide uppercase mb-6">
                {service.subtitle}
              </p>
              
              <p className="text-muted-foreground leading-relaxed mb-8">
                {service.description}
              </p>
              
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm">
                    <span className="w-1.5 h-1.5 bg-foreground mr-3" />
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
