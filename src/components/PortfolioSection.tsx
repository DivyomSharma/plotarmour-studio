import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 1,
    label: 'Battalion',
    type: 'Strategy Game',
    status: 'Active',
    description: 'Tactical combat system with narrative depth',
    image: '/battalion.png',
    link: 'https://playbattalion.vercel.app/'
  },
  {
    id: 2,
    label: 'PlotArmour Store',
    type: 'E-commerce',
    status: 'Active',
    description: 'Premium Streetwear Store',
    image: '/plotarmr.png',
    link: 'https://theplotarmour.store/'
  },
  {
    id: 3,
    label: 'Cavalier',
    type: 'Clothing Brand',
    status: 'Active',
    description: 'Premium Clothing Brand',
    image: '/cavalier.png',
    link: 'https://theplotarmour.store/cavalier'
  },
  {
    id: 4,
    label: 'The Last Procession',
    type: 'Narrative Game',
    status: 'In Development',
    description: 'Story-driven multiplayer experience',
    image: '/procession.png'
  },
  {
    id: 5,
    label: 'InfluencedAI',
    type: 'AI Platform',
    status: 'Planning',
    description: 'Creative tools ecosystem',
    image: '/influencedai.png'
  },
  {
    id: 6,
    label: 'Aryn Studio',
    type: 'Design Agency',
    status: 'In Development',
    description: 'Visual identity and brand systems',
    image: '/aryn.png'
  },
  {
    id: 7,
    label: 'Elev8 Media',
    type: 'Growth Agency',
    status: 'Active',
    description: 'Marketing and Media Development',
    image: '/elev8.png',
    link: 'https://elev8media.vercel.app/'
  },
  {
    id: 8,
    label: 'Diver App',
    type: 'Ocean Themed Social Media',
    status: 'Planning',
    description: 'Web3 based Decentralized Social Media App',
    image: '/diver.png'
  },
  {
    id: 9,
    label: 'Suruchi',
    type: 'Creative Production',
    status: 'Active',
    description: 'Dedicated creative production and manufacturing wing',
    image: '/suruchi.png',
    link: 'https://suruchi.theplotarmour.store/'
  },
];

export function PortfolioSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="py-32 md:py-40 bg-grey-900/30 relative" ref={ref}>
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, #666 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      <div className="container-studio relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-3 text-grey-500 text-sm tracking-[0.3em] uppercase mb-6">
            <span className="w-4 h-px bg-grey-600" />
            IPs & Agencies
            <span className="w-4 h-px bg-grey-600" />
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Worlds in Progress.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {projects.map((item, i) => {
            const Component = item.link ? motion.a : motion.div;
            const linkProps = item.link ? { href: item.link, target: "_blank", rel: "noopener noreferrer" } : {};

            return (
              <Component
                key={item.id}
                {...linkProps}
                className="group relative bg-background/60 border border-grey-800 overflow-hidden cursor-pointer transition-all duration-500 hover:border-grey-600 block"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Image or geometric pattern background */}
                <div className="aspect-[4/3] relative flex items-center justify-center bg-grey-900/50 overflow-hidden">
                  {item.image ? (
                    <>
                      <img
                        src={item.image}
                        alt={item.label}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </>
                  ) : (
                    <>
                      <div className="absolute inset-4 border border-grey-800/50" />
                      <div className="w-16 h-16 relative">
                        <div className="absolute inset-0 border border-grey-700 rotate-45 transition-all duration-500 group-hover:rotate-[135deg] group-hover:scale-110 group-hover:border-grey-500" />
                        <div className="absolute inset-2 border border-grey-800 rotate-45 transition-all duration-700 group-hover:rotate-[180deg]" />
                      </div>
                    </>
                  )}

                  {/* Status badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className={`text-[10px] tracking-[0.2em] uppercase px-2 py-1 border backdrop-blur-sm ${item.status === 'Active' ? 'text-green-400 border-green-400/30 bg-green-400/10' :
                      item.status === 'In Development' ? 'text-amber-400 border-amber-400/30 bg-amber-400/10' :
                        'text-grey-500 border-grey-700 bg-grey-900/50'
                      }`}>
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold group-hover:text-foreground transition-colors">{item.label}</h3>
                    <ExternalLink className={`w-4 h-4 text-grey-600 transition-opacity ${item.link ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                  </div>
                  <p className="text-xs text-grey-500 tracking-[0.2em] uppercase mb-3">{item.type}</p>
                  <p className="text-sm text-grey-400">{item.description}</p>
                </div>

                {/* Hover accent */}
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-grey-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Component>
            )
          })}
        </div>
      </div>
    </section>
  );
}
