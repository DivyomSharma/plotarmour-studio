import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const CLIENTS_ROW_1 = [
    { name: "PlotArmour Store", type: "text" },
    { name: "Cavalier", type: "text", font: "font-serif italic" },
    { name: "NomadClothings", type: "text" },
    { name: "ClutchDrop", type: "text", color: "text-grey-300 font-bold" },
    { name: "CodeStore", type: "text", color: "text-grey-400" },
    { name: "Wartex", type: "text", color: "text-grey-500 tracking-widest" },
    { name: "Ncrypt", type: "text", color: "text-grey-200" }
];

const CLIENTS_ROW_2 = [
    { name: "CodeStore", type: "text", color: "text-grey-400" },
    { name: "Wartex", type: "text", color: "text-grey-500 tracking-widest" },
    { name: "Ncrypt", type: "text", color: "text-grey-200" },
    { name: "PlotArmour Store", type: "text" },
    { name: "Cavalier", type: "text", font: "font-serif italic" },
    { name: "NomadClothings", type: "text" },
    { name: "ClutchDrop", type: "text", color: "text-grey-300 font-bold" }
];

export function ClientsSection() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    interface ClientItem {
        name: string;
        type: string;
        color?: string;
        font?: string;
    }

    // Component to render a single logo block
    const LogoBlock = ({ item }: { item: ClientItem }) => {
        if (item.type === "block") {
            return (
                <div className={`w-32 h-14 rounded-xl ${item.color} flex items-center justify-center shadow-lg`} key={item.name}>
                    <span className="text-white font-bold text-lg tracking-wide">{item.name}</span>
                </div>
            );
        }
        return (
            <div className="w-32 h-14 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center hover:bg-white/[0.05] transition-colors duration-300">
                <span className={`font-semibold text-sm ${item.color || 'text-grey-300'} ${item.font || ''}`}>
                    {item.name}
                </span>
            </div>
        );
    };

    return (
        <section ref={sectionRef} className="py-24 relative overflow-hidden bg-[#030305]" id="clients">
            {/* Top/Bottom gradient masks for smooth transition into background */}
            <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-background to-transparent z-10" />
            <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />

            {/* Left/Right gradient masks for smooth scrolling fade */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#030305] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#030305] to-transparent z-10 pointer-events-none" />

            <div className="relative z-20 mb-16 text-center">
                <motion.h2
                    className="text-2xl md:text-4xl font-bold tracking-tight text-white mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    We don't just work together,
                </motion.h2>
                <motion.h2
                    className="text-2xl md:text-4xl font-bold tracking-tight text-white"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    we <span className="text-grey-400">grow</span> together.
                </motion.h2>
            </div>

            <div className="relative z-0 flex flex-col gap-6 w-full overflow-hidden opacity-80 hover:opacity-100 transition-opacity duration-500">

                {/* Row 1 - scrolling left */}
                <div className="flex w-fit animate-marquee-left hover:[animation-play-state:paused]">
                    {/* Duplicate the array 3 times to ensure smooth infinite scrolling */}
                    {[...CLIENTS_ROW_1, ...CLIENTS_ROW_1, ...CLIENTS_ROW_1].map((client, idx) => (
                        <div key={`row1-${idx}`} className="mx-3 flex-shrink-0">
                            <LogoBlock item={client} />
                        </div>
                    ))}
                </div>

                {/* Row 2 - scrolling right */}
                <div className="flex w-fit animate-marquee-right hover:[animation-play-state:paused]">
                    {/* Duplicate the array 3 times to ensure smooth infinite scrolling */}
                    {[...CLIENTS_ROW_2, ...CLIENTS_ROW_2, ...CLIENTS_ROW_2].map((client, idx) => (
                        <div key={`row2-${idx}`} className="mx-3 flex-shrink-0">
                            <LogoBlock item={client} />
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
