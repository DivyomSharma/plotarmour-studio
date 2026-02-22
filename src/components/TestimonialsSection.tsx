import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
    {
        name: "Justin H.",
        title: "Head of Product | Apex",
        content: "I am beyond impressed with the results and would highly recommend PlotArmour Studio to anyone looking to elevate their brand and online presence.",
        initial: "J"
    },
    {
        name: "Harsh",
        title: "CEO | Ahatherapy",
        content: "Top notch graphic and product designs! The intent and ownership is on a different level. A personal reco to any startup which is young and need help on design, reach out to them!",
        initial: "H"
    },
    {
        name: "Hiveschool",
        title: "India's first sales focused B-School",
        content: "One of our proudest collabs with PlotArmour Studio for all of our design requirements, the most incredible team we can have.",
        initial: "H"
    },
    {
        name: "Gopi Krishna Lakkepuram",
        title: "Founder | Ahatherapy",
        content: "Our goal was a chatbot deployment flow that anyone could complete in under 60 seconds. PlotArmour Studio made it possible.",
        initial: "G"
    }
];

export function TestimonialsSection() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    return (
        <section ref={sectionRef} className="py-24 relative overflow-hidden" id="testimonials">
            <div className="container-studio relative z-10">

                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="inline-flex items-center justify-center mb-6">
                        <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-xs font-medium text-grey-300 tracking-wider uppercase">
                            They trust us
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-white">
                        Real feedback, <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">real results.</span>
                    </h2>
                    <p className="text-grey-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
                        Hear from the brands we've partnered with and discover the impact our designs and systems have made.
                    </p>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {TESTIMONIALS.map((testimonial, idx) => (
                        <motion.div
                            key={idx}
                            className="group relative bg-[#0a0a0c]/80 backdrop-blur-sm border border-white/[0.08] rounded-2xl p-8 flex flex-col h-full transition-all duration-500 hover:bg-[#111116] hover:border-white/[0.15] hover:-translate-y-2 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]"
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <Quote className="absolute top-6 right-6 w-8 h-8 text-white/[0.03] group-hover:text-white/[0.08] transition-colors duration-500" />

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-grey-800 to-grey-900 border border-white/10 flex items-center justify-center shadow-inner overflow-hidden">
                                    <span className="text-lg font-bold text-white/70">{testimonial.initial}</span>
                                </div>
                            </div>

                            <p className="text-grey-300 text-sm leading-relaxed mb-8 flex-grow italic relative z-10">
                                "{testimonial.content}"
                            </p>

                            <div className="mt-auto pt-4 border-t border-white/[0.06] relative z-10">
                                <h4 className="text-white font-semibold text-sm mb-1">{testimonial.name}</h4>
                                <p className="text-xs text-grey-500">{testimonial.title}</p>
                            </div>

                            {/* Hover effect gradient */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
