import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const experiments = [
    {
        number: '01',
        title: 'Streetwear Brand Concept',
        subtitle: 'Full visual direction + product campaign',
        gradient: 'from-purple-900/40 via-grey-900/60 to-grey-900',
        accentColor: 'from-purple-500/20 to-blue-500/10',
        tags: ['Brand Identity', 'Product Visuals', 'Campaign'],
    },
    {
        number: '02',
        title: 'Energy Drink Campaign',
        subtitle: 'AI visual production + ad concepts',
        gradient: 'from-blue-900/40 via-grey-900/60 to-grey-900',
        accentColor: 'from-blue-500/20 to-cyan-500/10',
        tags: ['Ad Creatives', 'AI Production', 'Visual System'],
    },
    {
        number: '03',
        title: 'Gaming Brand Identity',
        subtitle: 'Visual system + launch campaign',
        gradient: 'from-emerald-900/40 via-grey-900/60 to-grey-900',
        accentColor: 'from-emerald-500/20 to-teal-500/10',
        tags: ['Brand Universe', 'Creative Direction', 'Launch'],
    },
];

export function ExperimentsSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section
            id="experiments"
            className="py-24 md:py-32 lg:py-40 bg-grey-900/50 relative"
            ref={ref}
        >
            {/* Corner markers */}
            <div className="absolute top-8 left-8 w-8 h-8 border-l border-t border-grey-800 opacity-40" />
            <div className="absolute top-8 right-8 w-8 h-8 border-r border-t border-grey-800 opacity-40" />
            <div className="absolute bottom-8 left-8 w-8 h-8 border-l border-b border-grey-800 opacity-40" />
            <div className="absolute bottom-8 right-8 w-8 h-8 border-r border-b border-grey-800 opacity-40" />

            <div className="container-studio">
                {/* Section header */}
                <motion.div
                    className="text-center mb-16 md:mb-20"
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className="inline-flex items-center gap-3 text-grey-500 text-sm tracking-[0.3em] uppercase mb-6">
                        <span className="w-2 h-2 bg-grey-600" />
                        Studio Experiments
                        <span className="w-2 h-2 bg-grey-600" />
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                        Creative Drops
                    </h2>
                    <p className="text-grey-400 text-base md:text-lg max-w-2xl mx-auto">
                        2-hour brand experiments — proof that speed and quality aren't
                        mutually exclusive.
                    </p>
                </motion.div>

                {/* Experiment cards */}
                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                    {experiments.map((exp, i) => (
                        <motion.div
                            key={exp.number}
                            className="group relative border border-grey-800 bg-background/50 backdrop-blur-sm transition-all duration-500 hover:border-grey-600 overflow-hidden"
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                duration: 0.8,
                                delay: 0.2 + i * 0.15,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                        >
                            {/* Top accent line on hover */}
                            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-grey-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Visual area — gradient placeholder */}
                            <div
                                className={`relative h-48 md:h-56 bg-gradient-to-br ${exp.gradient} overflow-hidden`}
                            >
                                {/* Accent glow */}
                                <div
                                    className={`absolute inset-0 bg-gradient-to-br ${exp.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                                />

                                {/* Grid pattern inside card visual */}
                                <div
                                    className="absolute inset-0 opacity-[0.06]"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
                                        backgroundSize: '30px 30px',
                                    }}
                                />

                                {/* Experiment number */}
                                <div className="absolute top-5 left-6">
                                    <span className="text-xs text-grey-400 tracking-[0.3em] uppercase">
                                        Drop {exp.number}
                                    </span>
                                </div>

                                {/* 2HR badge */}
                                <div className="absolute top-5 right-6">
                                    <span className="px-2 py-1 text-[10px] text-grey-300 border border-grey-600/50 tracking-[0.2em] uppercase bg-black/30 backdrop-blur-sm">
                                        2HR Build
                                    </span>
                                </div>

                                {/* Large decorative number */}
                                <div className="absolute bottom-4 right-6 text-7xl md:text-8xl font-bold text-white/[0.04] leading-none select-none">
                                    {exp.number}
                                </div>
                            </div>

                            {/* Content area */}
                            <div className="p-6 md:p-8">
                                <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-foreground transition-colors">
                                    {exp.title}
                                </h3>
                                <p className="text-sm text-grey-400 mb-5">{exp.subtitle}</p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {exp.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-[10px] text-grey-500 tracking-[0.15em] uppercase px-2 py-1 border border-grey-800"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* CTA */}
                                <div className="flex items-center text-sm text-grey-500 group-hover:text-foreground transition-colors duration-300">
                                    <span className="tracking-wide uppercase">
                                        View Experiment
                                    </span>
                                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
