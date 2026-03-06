import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { PhilosophyScene3D } from './PhilosophyScene';

/* ─── Floating particles ─── */
interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    duration: number;
    delay: number;
    opacity: number;
}

function generateParticles(count: number): Particle[] {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 20 + 15,
        delay: Math.random() * -20,
        opacity: Math.random() * 0.4 + 0.1,
    }));
}

const particles = generateParticles(40);

function FloatingParticles() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size,
                        background: `radial-gradient(circle, rgba(139,92,246,${p.opacity}), rgba(96,165,250,${p.opacity * 0.5}))`,
                        boxShadow: `0 0 ${p.size * 3}px rgba(139,92,246,${p.opacity * 0.3})`,
                    }}
                    animate={{
                        y: [0, -30 - Math.random() * 40, 0],
                        x: [0, (Math.random() - 0.5) * 30, 0],
                        opacity: [p.opacity * 0.5, p.opacity, p.opacity * 0.5],
                    }}
                    transition={{
                        duration: p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            ))}
        </div>
    );
}



/* ─── Animated gradient line ─── */
function AnimatedGradientLine() {
    return (
        <div className="relative w-16 sm:w-20 h-px overflow-hidden">
            <motion.div
                className="absolute inset-0"
                style={{
                    background:
                        'linear-gradient(90deg, transparent, #60a5fa, #a78bfa, #818cf8, transparent)',
                    backgroundSize: '200% 100%',
                }}
                animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />
        </div>
    );
}

/* ─── Main section ─── */
export function PhilosophySection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section
            className="py-32 md:py-44 lg:py-52 relative overflow-hidden"
            ref={ref}
        >
            {/* 3D wireframe sphere scene */}
            <PhilosophyScene3D />

            {/* Floating space-dust particles */}
            <FloatingParticles />

            {/* Glowing orb behind text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                    className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] rounded-full"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(139,92,246,0.07) 0%, rgba(96,165,250,0.04) 40%, transparent 70%)',
                    }}
                    animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            </div>

            {/* Secondary smaller orb */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                    className="w-[150px] h-[150px] md:w-[250px] md:h-[250px] rounded-full"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(96,165,250,0.08) 0%, transparent 60%)',
                    }}
                    animate={{
                        scale: [1.1, 0.9, 1.1],
                        opacity: [0.4, 0.8, 0.4],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 1,
                    }}
                />
            </div>

            <div className="container-studio relative z-10">
                <div className="max-w-5xl mx-auto text-center">
                    {/* Section label with animated gradient lines */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ duration: 1 }}
                        className="mb-14 md:mb-20 flex items-center justify-center gap-4"
                    >
                        <AnimatedGradientLine />
                        <span className="text-grey-500 text-xs sm:text-sm tracking-[0.3em] uppercase">
                            Our Philosophy
                        </span>
                        <AnimatedGradientLine />
                    </motion.div>

                    {/* Line 1 */}
                    <motion.p
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-grey-400 mb-4 md:mb-6"
                        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                        animate={
                            isInView
                                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                                : {}
                        }
                        transition={{
                            duration: 0.8,
                            delay: 0.3,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        We believe brands are not just logos.
                    </motion.p>

                    {/* Line 2 — "worlds" highlighted */}
                    <motion.p
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-grey-400 mb-4 md:mb-6"
                        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                        animate={
                            isInView
                                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                                : {}
                        }
                        transition={{
                            duration: 0.8,
                            delay: 0.8,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        They are{' '}
                        <span className="text-gradient-blue relative inline-block">
                            worlds
                            {/* Animated underline beam */}
                            <motion.span
                                className="absolute -bottom-1 left-0 h-px w-full"
                                style={{
                                    background:
                                        'linear-gradient(90deg, transparent, #60a5fa, #a78bfa, transparent)',
                                }}
                                initial={{ scaleX: 0, transformOrigin: 'left' }}
                                animate={isInView ? { scaleX: 1 } : {}}
                                transition={{
                                    duration: 0.8,
                                    delay: 1.4,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                            />
                        </span>{' '}
                        people step into.
                    </motion.p>

                    {/* Line 3 — biggest, white, punchy */}
                    <motion.p
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground"
                        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                        animate={
                            isInView
                                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                                : {}
                        }
                        transition={{
                            duration: 0.8,
                            delay: 1.3,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        At PlotArmour, we build those{' '}
                        <span className="text-gradient-blue">worlds.</span>
                    </motion.p>

                    {/* Bottom accent line */}
                    <motion.div
                        className="mt-14 md:mt-20 flex justify-center"
                        initial={{ scaleX: 0 }}
                        animate={isInView ? { scaleX: 1 } : {}}
                        transition={{
                            duration: 0.8,
                            delay: 1.8,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        <div className="w-24 h-px bg-gradient-to-r from-transparent via-grey-500 to-transparent" />
                    </motion.div>

                    {/* Micro CTA */}
                    <motion.div
                        className="mt-8 md:mt-10"
                        initial={{ opacity: 0, y: 15 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 0.6,
                            delay: 2.1,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        <a
                            href="#experiments"
                            className="group inline-flex items-center gap-2 text-sm text-grey-500 tracking-wide uppercase transition-colors duration-300 hover:text-foreground"
                        >
                            Explore Our Experiments
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
