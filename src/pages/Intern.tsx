import { motion, useInView } from 'framer-motion';
import { useRef, useState, useCallback } from 'react';
import { ArrowRight, ArrowLeft, ExternalLink, FileText, Award, Shield, BarChart3 } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { Link } from 'react-router-dom';
import { Footer } from '@/components/Footer';

const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSflq3iojscv-9dgWYQe55a3ScQqsNfgEbTqT_TnRRKDON3N2A/viewform?usp=dialog';

/* ─── 3D Floating Torus ─── */
function FloatingTorus() {
    return (
        <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.5}>
            <mesh>
                <torusGeometry args={[1.2, 0.35, 32, 100]} />
                <meshStandardMaterial
                    color="#ffffff"
                    wireframe
                    transparent
                    opacity={0.15}
                />
            </mesh>
            <mesh>
                <torusGeometry args={[1.2, 0.35, 32, 100]} />
                <meshStandardMaterial
                    color="#888888"
                    transparent
                    opacity={0.06}
                />
            </mesh>
        </Float>
    );
}

/* ─── Role Card with 3D tilt ─── */
function RoleCard({ title, index }: { title: string; index: number }) {
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: y * -12, y: x * 12 });
    }, []);

    const handleMouseLeave = useCallback(() => {
        setTilt({ x: 0, y: 0 });
    }, []);

    return (
        <motion.div
            ref={cardRef}
            className="group relative studio-card p-8 cursor-default"
            style={{
                perspective: '1000px',
                transformStyle: 'preserve-3d',
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <motion.div
                style={{
                    transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                    transition: 'transform 0.15s ease-out',
                }}
            >
                {/* Index number */}
                <span className="text-[10px] text-grey-600 tracking-[0.3em] uppercase font-medium">
                    {String(index + 1).padStart(2, '0')}
                </span>

                <h3 className="text-lg font-bold mt-3 mb-4 group-hover:text-foreground transition-colors duration-300">
                    {title}
                </h3>

                <span className="inline-block text-[10px] text-grey-500 tracking-[0.15em] uppercase border border-grey-800 px-3 py-1.5">
                    Remote &nbsp;|&nbsp; Project-Based &nbsp;|&nbsp; Performance-Evaluated
                </span>
            </motion.div>

            {/* Hover glow line */}
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-grey-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>
    );
}

/* ─── Timeline Node ─── */
function TimelineNode({ label, index, total }: { label: string; index: number; total: number }) {
    return (
        <motion.div
            className="flex flex-col items-center relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.5, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
            {/* Node */}
            <div className="relative">
                <div className="w-4 h-4 border border-grey-500 rotate-45 bg-background z-10 relative transition-all duration-300 group-hover:border-foreground" />
                <div className="absolute inset-0 w-4 h-4 border border-grey-700 rotate-45 animate-pulse opacity-30" />
            </div>

            {/* Label */}
            <span className="mt-4 text-[11px] tracking-[0.15em] uppercase text-grey-400 text-center max-w-[100px]">
                {label}
            </span>

            {/* Connecting line (except on last node) */}
            {index < total - 1 && (
                <div className="hidden md:block absolute top-2 left-[calc(50%+12px)] w-[calc(100%)] h-px">
                    <motion.div
                        className="h-full bg-gradient-to-r from-grey-600 to-grey-800"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.12 + 0.3, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: 'left' }}
                    />
                </div>
            )}
        </motion.div>
    );
}

/* ─── MAIN PAGE ─── */
const Intern = () => {
    const aboutRef = useRef(null);
    const isAboutInView = useInView(aboutRef, { once: true, margin: '-100px' });
    const certRef = useRef(null);
    const isCertInView = useInView(certRef, { once: true, margin: '-100px' });
    const ctaRef = useRef(null);
    const isCtaInView = useInView(ctaRef, { once: true, margin: '-100px' });

    const roles = [
        'AI Content Creation Intern',
        'Web Development Intern (Frontend / Backend)',
        'UI/UX & Graphic Design Intern',
        'Digital Brand & Experience Intern',
        'Research & Development Intern',
        'Business Marketing Operations Intern',
    ];

    const timelineSteps = ['Application', 'Offer', 'Active Internship', 'Completion', 'Growth'];

    const certItems = [
        { icon: FileText, label: 'Official Internship Offer Letter' },
        { icon: Shield, label: 'Structured Agreement' },
        { icon: Award, label: 'Completion Certificate' },
        { icon: BarChart3, label: 'Performance Evaluation' },
    ];

    const emphasisPoints = [
        'Real-world project contribution',
        'Structured mentorship',
        'Performance-based growth',
        'Brand-focused execution',
    ];

    return (
        <main className="relative bg-background">
            {/* Overlays */}
            <div className="noise-overlay" />
            <div className="scanline-overlay" />

            {/* ─── Back Navigation ─── */}
            <motion.div
                className="fixed top-6 left-6 z-50"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-xs text-grey-500 tracking-[0.2em] uppercase hover:text-foreground transition-colors duration-300 group"
                >
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                    Studio
                </Link>
            </motion.div>

            {/* ═══════════════════════════════════════════════════
          SECTION 1 — HERO
      ═══════════════════════════════════════════════════ */}
            <section className="relative min-h-screen flex items-center overflow-hidden">
                {/* 3D Canvas */}
                <div className="absolute inset-0 z-0">
                    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                        <ambientLight intensity={0.3} />
                        <directionalLight position={[3, 3, 3]} intensity={0.5} />
                        <pointLight position={[-3, -3, 2]} intensity={0.2} color="#666" />
                        <FloatingTorus />
                    </Canvas>
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background z-[1]" />

                {/* Subtle grid */}
                <div className="absolute inset-0 opacity-[0.02] z-[1]" style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, #666 1px, transparent 0)',
                    backgroundSize: '50px 50px',
                }} />

                <div className="container-studio relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span className="inline-flex items-center gap-2 text-grey-500 text-sm tracking-[0.3em] uppercase mb-8">
                                <span className="w-2 h-2 bg-green-500/60 animate-pulse" />
                                Now Accepting Applications
                            </span>
                        </motion.div>

                        <motion.h1
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            Intern at
                            <br />
                            <span className="text-gradient-subtle">PlotArmour Studio</span>
                        </motion.h1>

                        <motion.p
                            className="text-lg md:text-xl text-grey-300 max-w-2xl mx-auto mb-12 leading-relaxed"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            Work on real projects in AI, design, development, and digital strategy.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <a
                                href={FORM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center justify-center gap-3 px-10 py-5 border border-foreground bg-foreground text-background font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:bg-transparent hover:text-foreground"
                            >
                                Apply Now
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </a>
                        </motion.div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                >
                    <span className="text-[10px] text-grey-500 tracking-[0.4em] uppercase">Scroll to Explore</span>
                    <motion.div
                        className="w-px h-12 bg-gradient-to-b from-grey-500 via-grey-600 to-transparent"
                        animate={{ scaleY: [1, 1.3, 1] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </motion.div>
            </section>

            {/* ═══════════════════════════════════════════════════
          SECTION 2 — ABOUT THE INTERNSHIP
      ═══════════════════════════════════════════════════ */}
            <section className="py-32 md:py-40 relative" ref={aboutRef}>
                <div className="absolute inset-0 opacity-[0.015]" style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, #666 1px, transparent 0)',
                    backgroundSize: '40px 40px',
                }} />

                <div className="container-studio relative z-10">
                    <motion.div
                        className="max-w-3xl mx-auto text-center mb-16"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isAboutInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-3 text-grey-500 text-sm tracking-[0.3em] uppercase mb-6">
                            <span className="w-4 h-px bg-grey-600" />
                            About the Internship
                            <span className="w-4 h-px bg-grey-600" />
                        </span>

                        <p className="text-lg md:text-xl text-grey-300 leading-relaxed mb-12">
                            PlotArmour Studio offers structured, project-driven internships designed to provide
                            hands-on experience in creative technology, digital systems, and research-led execution.
                        </p>
                    </motion.div>

                    {/* Emphasis Points */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {emphasisPoints.map((point, i) => (
                            <motion.div
                                key={point}
                                className="studio-card p-6 text-center"
                                initial={{ opacity: 0, y: 20 }}
                                animate={isAboutInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <span className="text-[10px] text-grey-600 tracking-[0.3em] uppercase block mb-3">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <p className="text-sm text-grey-300 font-medium">{point}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════
          SECTION 3 — OPEN ROLES
      ═══════════════════════════════════════════════════ */}
            <section className="py-32 md:py-40 bg-grey-900/30 relative">
                <div className="absolute inset-0 opacity-[0.02]" style={{
                    backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)',
                    backgroundSize: '80px 80px',
                }} />

                {/* Corner brackets */}
                <div className="absolute top-12 left-12 w-12 h-12 border-l border-t border-grey-800 opacity-30" />
                <div className="absolute top-12 right-12 w-12 h-12 border-r border-t border-grey-800 opacity-30" />
                <div className="absolute bottom-12 left-12 w-12 h-12 border-l border-b border-grey-800 opacity-30" />
                <div className="absolute bottom-12 right-12 w-12 h-12 border-r border-b border-grey-800 opacity-30" />

                <div className="container-studio relative z-10">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-3 text-grey-500 text-sm tracking-[0.3em] uppercase mb-6">
                            <span className="w-4 h-px bg-grey-600" />
                            Open Roles
                            <span className="w-4 h-px bg-grey-600" />
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                            Find Your <span className="text-grey-400">Position.</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                        {roles.map((role, i) => (
                            <RoleCard key={role} title={role} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════
          SECTION 4 — INTERNSHIP JOURNEY TIMELINE
      ═══════════════════════════════════════════════════ */}
            <section className="py-32 md:py-40 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.015]" style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, #666 1px, transparent 0)',
                    backgroundSize: '40px 40px',
                }} />

                <div className="container-studio relative z-10">
                    <motion.div
                        className="text-center mb-20"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-3 text-grey-500 text-sm tracking-[0.3em] uppercase mb-6">
                            <span className="w-4 h-px bg-grey-600" />
                            Internship Structure
                            <span className="w-4 h-px bg-grey-600" />
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                            Your <span className="text-grey-400">Journey.</span>
                        </h2>
                    </motion.div>

                    {/* Timeline */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0 max-w-4xl mx-auto mb-20">
                        {timelineSteps.map((step, i) => (
                            <TimelineNode key={step} label={step} index={i} total={timelineSteps.length} />
                        ))}
                    </div>

                    {/* Structure Details */}
                    <motion.div
                        className="max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: 'Duration', value: '1–6 Months' },
                                { label: 'Mode', value: 'Remote' },
                                { label: 'Stipend', value: 'Unpaid' },
                                { label: 'Growth', value: 'Performance-Based' },
                            ].map((item, i) => (
                                <div key={item.label} className="studio-card p-5 text-center">
                                    <span className="text-[10px] text-grey-600 tracking-[0.2em] uppercase block mb-2">{item.label}</span>
                                    <span className="text-sm font-bold text-foreground">{item.value}</span>
                                </div>
                            ))}
                        </div>

                        <motion.p
                            className="text-sm text-grey-400 text-center mt-8 leading-relaxed border border-grey-800/50 px-6 py-4"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            Exceptional performance may lead to paid extensions or long-term roles at management discretion.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════
          SECTION 5 — CERTIFICATION & VERIFICATION
      ═══════════════════════════════════════════════════ */}
            <section className="py-32 md:py-40 bg-grey-900/30 relative" ref={certRef}>
                <div className="absolute inset-0 opacity-[0.02]" style={{
                    backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }} />

                <div className="container-studio relative z-10">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isCertInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-3 text-grey-500 text-sm tracking-[0.3em] uppercase mb-6">
                            <span className="w-4 h-px bg-grey-600" />
                            Certification & Verification
                            <span className="w-4 h-px bg-grey-600" />
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                            Every Intern <span className="text-grey-400">Receives.</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {certItems.map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.label}
                                    className="studio-card p-8 text-center group"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isCertInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <Icon className="w-6 h-6 text-grey-500 mx-auto mb-4 group-hover:text-foreground transition-colors duration-300" />
                                    <p className="text-sm text-grey-300 font-medium">{item.label}</p>
                                </motion.div>
                            );
                        })}
                    </div>

                    <motion.p
                        className="text-xs text-grey-600 text-center mt-8 tracking-[0.15em] uppercase"
                        initial={{ opacity: 0 }}
                        animate={isCertInView ? { opacity: 1 } : {}}
                        transition={{ duration: 0.5, delay: 0.6 }}
                    >
                        Certificates include a unique ID for verification.
                    </motion.p>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════
          SECTION 6 — APPLY CTA
      ═══════════════════════════════════════════════════ */}
            <section className="py-32 md:py-40 relative overflow-hidden" ref={ctaRef}>
                {/* Background grid */}
                <div className="absolute inset-0 opacity-[0.03]" style={{
                    backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)',
                    backgroundSize: '80px 80px',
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
                        animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-2 text-grey-500 text-sm tracking-[0.3em] uppercase mb-8">
                            <span className="w-2 h-2 bg-green-500/60 animate-pulse" />
                            Applications Open
                        </span>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
                            Ready to Build
                            <br />
                            <span className="text-grey-400">With Us?</span>
                        </h2>

                        <p className="text-lg text-grey-400 mx-auto max-w-xl mb-12">
                            Submit your application and join the team building the next generation
                            of digital experiences, games, and brands.
                        </p>

                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <a
                                href={FORM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center justify-center gap-3 px-10 py-5 border border-foreground bg-foreground text-background font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:bg-transparent hover:text-foreground"
                            >
                                <ExternalLink className="w-4 h-4" />
                                Apply Now
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </a>

                            <a
                                href="mailto:career.theplotarmour@gmail.com"
                                className="group inline-flex items-center justify-center px-10 py-5 border border-grey-600 text-foreground font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:border-foreground hover:bg-grey-900/50"
                            >
                                Contact Careers
                                <span className="ml-3 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-4" />
                            </a>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* ─── FOOTER ─── */}
            <Footer />
        </main>
    );
};

export default Intern;
