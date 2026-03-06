import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { Zap } from 'lucide-react';

const capabilities = [
    'Creative Direction',
    'Brand Identity',
    'Visual Language',
    'Ad Concepts',
    'Product Visuals',
    'Landing Pages',
    'AI Generated Assets',
    'Campaign Direction',
];

const TOTAL_SECONDS = 2 * 60 * 60; // 2 hours

function formatTime(totalSeconds: number) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return {
        hours: String(h).padStart(2, '0'),
        minutes: String(m).padStart(2, '0'),
        seconds: String(s).padStart(2, '0'),
    };
}

function CountdownTimer() {
    const [seconds, setSeconds] = useState(TOTAL_SECONDS);
    const [isPaused, setIsPaused] = useState(false);

    const tick = useCallback(() => {
        setSeconds((prev) => {
            if (prev <= 0) {
                setIsPaused(true);
                setTimeout(() => {
                    setSeconds(TOTAL_SECONDS);
                    setIsPaused(false);
                }, 2000);
                return 0;
            }
            return prev - 1;
        });
    }, []);

    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(tick, 1000);
        return () => clearInterval(interval);
    }, [isPaused, tick]);

    const time = formatTime(seconds);

    const digitClass =
        'inline-block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight tabular-nums';
    const separatorClass =
        'inline-block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-grey-500 mx-1 sm:mx-2 md:mx-3';

    return (
        <div className="relative">
            {/* Glow backdrop */}
            <div className="absolute inset-0 blur-[100px] opacity-20 bg-gradient-to-br from-blue-500/30 via-purple-500/20 to-transparent pointer-events-none" />

            <div className="relative border border-grey-800 bg-grey-900/30 backdrop-blur-sm p-8 md:p-12 lg:p-16">
                {/* Top accent line */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

                <div className="flex items-center justify-center">
                    <span className={digitClass}>{time.hours}</span>
                    <span className={separatorClass}>:</span>
                    <span className={digitClass}>{time.minutes}</span>
                    <span className={separatorClass}>:</span>
                    <span className={digitClass}>{time.seconds}</span>
                </div>

                <div className="mt-6 md:mt-8 text-center">
                    <span className="text-xs text-grey-500 tracking-[0.3em] uppercase">
                        Our rapid brand prototyping framework
                    </span>
                </div>
            </div>
        </div>
    );
}

export function BrandLabSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section
            id="brand-lab"
            className="py-24 md:py-32 lg:py-40 relative overflow-hidden"
            ref={ref}
        >
            {/* Background grid */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Corner markers */}
            <div className="absolute top-8 left-8 w-8 h-8 border-l border-t border-grey-800 opacity-40" />
            <div className="absolute top-8 right-8 w-8 h-8 border-r border-t border-grey-800 opacity-40" />
            <div className="absolute bottom-8 left-8 w-8 h-8 border-l border-b border-grey-800 opacity-40" />
            <div className="absolute bottom-8 right-8 w-8 h-8 border-r border-b border-grey-800 opacity-40" />

            <div className="container-studio relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left — Text + Capabilities */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-2 text-grey-500 text-sm tracking-[0.3em] uppercase mb-6">
                            <Zap className="w-4 h-4" />
                            Rapid Brand Lab
                        </span>

                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
                            Build a Brand Universe
                            <br />
                            <span className="text-gradient-blue">in 2 Hours.</span>
                        </h2>

                        <p className="text-base md:text-lg text-grey-300 leading-relaxed mb-10 max-w-lg">
                            From idea to execution — we prototype complete brand worlds in
                            under two hours. Concept, visuals, campaign direction, and digital
                            presence. All in one sprint.
                        </p>

                        {/* Capability tags */}
                        <div className="flex flex-wrap gap-2 md:gap-3">
                            {capabilities.map((cap, i) => (
                                <motion.span
                                    key={cap}
                                    className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm text-grey-300 border border-grey-700 bg-grey-900/40 backdrop-blur-sm tracking-wide uppercase transition-all duration-300 hover:border-grey-500 hover:text-foreground hover:bg-grey-800/50"
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.4 + i * 0.06,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                >
                                    {cap}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right — Timer */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{
                            duration: 0.9,
                            delay: 0.2,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        <CountdownTimer />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
