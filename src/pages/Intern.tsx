import { motion, useInView } from 'framer-motion';
import { useRef, useState, useCallback, useMemo } from 'react';
import { ArrowRight, ArrowLeft, ExternalLink, FileText, Award, Shield, BarChart3 } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial } from '@react-three/drei';
import { Link } from 'react-router-dom';
import { Footer } from '@/components/Footer';
import * as THREE from 'three';

const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSflq3iojscv-9dgWYQe55a3ScQqsNfgEbTqT_TnRRKDON3N2A/viewform?usp=dialog';

/* ─── Reusable glass card classes ─── */
const glassCard = 'relative bg-white/[0.03] border border-white/[0.08] rounded-2xl backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-500 hover:bg-white/[0.06] hover:border-white/[0.15] hover:shadow-[0_8px_40px_rgba(120,120,255,0.06)]';
const glassCardInner = 'absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.05] via-transparent to-white/[0.02] pointer-events-none';
const glassShimmer = 'absolute -inset-px rounded-2xl bg-gradient-to-r from-transparent via-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none';

/* ─── Animated background orbs ─── */
function GlassOrbs() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
                className="absolute w-[500px] h-[500px] rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(100,120,255,0.08) 0%, transparent 70%)',
                    top: '10%', left: '-10%',
                    filter: 'blur(80px)',
                }}
                animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute w-[400px] h-[400px] rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(180,100,255,0.06) 0%, transparent 70%)',
                    top: '50%', right: '-5%',
                    filter: 'blur(80px)',
                }}
                animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
                transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute w-[350px] h-[350px] rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(50,200,220,0.05) 0%, transparent 70%)',
                    bottom: '10%', left: '30%',
                    filter: 'blur(100px)',
                }}
                animate={{ x: [0, 40, 0], y: [0, -50, 0] }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            />
        </div>
    );
}

/* ─── 3D Glass Torus ─── */
function GlassTorus() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
            meshRef.current.rotation.y += 0.003;
        }
    });

    return (
        <Float speed={1.2} rotationIntensity={0.4} floatIntensity={1.8}>
            <mesh ref={meshRef}>
                <torusGeometry args={[1.4, 0.4, 48, 120]} />
                <MeshTransmissionMaterial
                    backside
                    thickness={0.3}
                    chromaticAberration={0.3}
                    anisotropy={0.3}
                    distortion={0.2}
                    distortionScale={0.5}
                    temporalDistortion={0.1}
                    transmission={0.95}
                    roughness={0.1}
                    ior={1.5}
                    color="#aaaaff"
                    attenuationDistance={0.5}
                    attenuationColor="#ffffff"
                />
            </mesh>
            {/* Inner glow ring */}
            <mesh>
                <torusGeometry args={[1.4, 0.42, 48, 120]} />
                <meshStandardMaterial
                    color="#8888ff"
                    transparent
                    opacity={0.04}
                    side={THREE.DoubleSide}
                />
            </mesh>
        </Float>
    );
}

/* ─── Role Card with glass tilt ─── */
function RoleCard({ title, index }: { title: string; index: number }) {
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setTilt({ x: (y - 0.5) * -10, y: (x - 0.5) * 10 });
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }, []);

    const handleMouseLeave = useCallback(() => {
        setTilt({ x: 0, y: 0 });
    }, []);

    return (
        <motion.div
            ref={cardRef}
            className={`group relative ${glassCard} p-8 cursor-default overflow-hidden`}
            style={{ perspective: '1000px' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Glass inner gradient */}
            <div className={glassCardInner} />

            {/* Mouse-follow spotlight */}
            <div
                className="absolute w-[200px] h-[200px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(150,150,255,0.1) 0%, transparent 70%)',
                    left: mousePos.x - 100,
                    top: mousePos.y - 100,
                }}
            />

            {/* Shimmer edge */}
            <div className={glassShimmer} />

            <motion.div
                style={{
                    transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                    transition: 'transform 0.15s ease-out',
                }}
                className="relative z-10"
            >
                <span className="text-[10px] text-white/30 tracking-[0.3em] uppercase font-medium">
                    {String(index + 1).padStart(2, '0')}
                </span>

                <h3 className="text-lg font-bold mt-3 mb-4 text-white/80 group-hover:text-white transition-colors duration-300">
                    {title}
                </h3>

                <span className="inline-block text-[10px] text-white/30 tracking-[0.15em] uppercase border border-white/[0.08] rounded-full px-4 py-1.5 backdrop-blur-sm">
                    Remote &nbsp;|&nbsp; Project-Based &nbsp;|&nbsp; Performance-Evaluated
                </span>
            </motion.div>

            {/* Bottom glow line */}
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
            {/* Glass node */}
            <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.1] backdrop-blur-xl flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.3)] rotate-45">
                    <span className="text-[10px] text-white/50 font-bold -rotate-45">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="absolute inset-0 w-10 h-10 rounded-xl border border-white/[0.05] rotate-45 animate-pulse" />
            </div>

            {/* Label */}
            <span className="mt-5 text-[11px] tracking-[0.15em] uppercase text-white/40 text-center max-w-[120px]">
                {label}
            </span>

            {/* Connecting line */}
            {index < total - 1 && (
                <div className="hidden md:block absolute top-5 left-[calc(50%+28px)] w-[calc(100%-56px)] h-px">
                    <motion.div
                        className="h-full bg-gradient-to-r from-white/10 via-white/[0.06] to-transparent"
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

/* ─── Glass button styles ─── */
const primaryBtn = 'group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl bg-white/90 text-black font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]';
const secondaryBtn = 'group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl border border-white/[0.12] bg-white/[0.04] backdrop-blur-xl text-white/80 font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:bg-white/[0.08] hover:border-white/[0.2] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]';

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
        <main className="relative bg-[#050508] text-white font-chakra overflow-hidden">
            {/* Global ambient orbs */}
            <GlassOrbs />

            {/* Subtle noise texture */}
            <div className="noise-overlay" />

            {/* ─── Back Navigation ─── */}
            <motion.div
                className="fixed top-6 left-6 z-50"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <Link
                    to="/"
                    className={`inline-flex items-center gap-2 text-xs text-white/40 tracking-[0.2em] uppercase hover:text-white transition-colors duration-300 group px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl`}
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
                        <ambientLight intensity={0.5} />
                        <directionalLight position={[5, 5, 5]} intensity={0.4} />
                        <pointLight position={[-3, -2, 3]} intensity={0.3} color="#7777ff" />
                        <pointLight position={[3, 2, -3]} intensity={0.2} color="#ff77ff" />
                        <GlassTorus />
                    </Canvas>
                </div>

                {/* Radial gradient overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#050508_80%)] z-[1]" />

                <div className="container-studio relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span className="inline-flex items-center gap-3 text-white/40 text-sm tracking-[0.3em] uppercase mb-8 px-5 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl">
                                <span className="w-2 h-2 rounded-full bg-emerald-400/60 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.4)]" />
                                Now Accepting Applications
                            </span>
                        </motion.div>

                        <motion.h1
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span className="text-white/90">Intern at</span>
                            <br />
                            <span className="bg-gradient-to-r from-white/80 via-blue-200/80 to-purple-200/60 bg-clip-text text-transparent">
                                PlotArmour Studio
                            </span>
                        </motion.h1>

                        <motion.p
                            className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-12 leading-relaxed"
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
                            <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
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
                    <span className="text-[10px] text-white/30 tracking-[0.4em] uppercase">Scroll to Explore</span>
                    <motion.div
                        className="w-px h-12 bg-gradient-to-b from-white/20 via-white/10 to-transparent"
                        animate={{ scaleY: [1, 1.3, 1] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </motion.div>
            </section>

            {/* ═══════════════════════════════════════════════════
          SECTION 2 — ABOUT THE INTERNSHIP
      ═══════════════════════════════════════════════════ */}
            <section className="py-32 md:py-40 relative" ref={aboutRef}>
                <div className="container-studio relative z-10">
                    <motion.div
                        className="max-w-3xl mx-auto text-center mb-16"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isAboutInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-3 text-white/30 text-sm tracking-[0.3em] uppercase mb-6">
                            <span className="w-8 h-px bg-gradient-to-r from-transparent to-white/20" />
                            About the Internship
                            <span className="w-8 h-px bg-gradient-to-l from-transparent to-white/20" />
                        </span>

                        <p className="text-lg md:text-xl text-white/40 leading-relaxed mb-12">
                            PlotArmour Studio offers structured, project-driven internships designed to provide
                            hands-on experience in creative technology, digital systems, and research-led execution.
                        </p>
                    </motion.div>

                    {/* Emphasis Points as glass cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {emphasisPoints.map((point, i) => (
                            <motion.div
                                key={point}
                                className={`group ${glassCard} p-6 text-center`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isAboutInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <div className={glassCardInner} />
                                <div className="relative z-10">
                                    <span className="text-[10px] text-white/20 tracking-[0.3em] uppercase block mb-3">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <p className="text-sm text-white/60 font-medium">{point}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════
          SECTION 3 — OPEN ROLES
      ═══════════════════════════════════════════════════ */}
            <section className="py-32 md:py-40 relative">
                {/* Ambient glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-30 pointer-events-none" style={{
                    background: 'radial-gradient(circle, rgba(80,80,200,0.05) 0%, transparent 60%)',
                    filter: 'blur(60px)',
                }} />

                <div className="container-studio relative z-10">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-3 text-white/30 text-sm tracking-[0.3em] uppercase mb-6">
                            <span className="w-8 h-px bg-gradient-to-r from-transparent to-white/20" />
                            Open Roles
                            <span className="w-8 h-px bg-gradient-to-l from-transparent to-white/20" />
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                            Find Your <span className="text-white/30">Position.</span>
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
                <div className="container-studio relative z-10">
                    <motion.div
                        className="text-center mb-20"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-3 text-white/30 text-sm tracking-[0.3em] uppercase mb-6">
                            <span className="w-8 h-px bg-gradient-to-r from-transparent to-white/20" />
                            Internship Structure
                            <span className="w-8 h-px bg-gradient-to-l from-transparent to-white/20" />
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                            Your <span className="text-white/30">Journey.</span>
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
                            ].map((item) => (
                                <div key={item.label} className={`group ${glassCard} p-5 text-center`}>
                                    <div className={glassCardInner} />
                                    <div className="relative z-10">
                                        <span className="text-[10px] text-white/20 tracking-[0.2em] uppercase block mb-2">{item.label}</span>
                                        <span className="text-sm font-bold text-white/80">{item.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <motion.div
                            className={`${glassCard} mt-8 px-6 py-4 text-center`}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <div className={glassCardInner} />
                            <p className="text-sm text-white/35 leading-relaxed relative z-10">
                                Exceptional performance may lead to paid extensions or long-term roles at management discretion.
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════
          SECTION 5 — CERTIFICATION & VERIFICATION
      ═══════════════════════════════════════════════════ */}
            <section className="py-32 md:py-40 relative" ref={certRef}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-25 pointer-events-none" style={{
                    background: 'radial-gradient(circle, rgba(120,80,200,0.06) 0%, transparent 60%)',
                    filter: 'blur(80px)',
                }} />

                <div className="container-studio relative z-10">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isCertInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-3 text-white/30 text-sm tracking-[0.3em] uppercase mb-6">
                            <span className="w-8 h-px bg-gradient-to-r from-transparent to-white/20" />
                            Certification & Verification
                            <span className="w-8 h-px bg-gradient-to-l from-transparent to-white/20" />
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                            Every Intern <span className="text-white/30">Receives.</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {certItems.map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.label}
                                    className={`group ${glassCard} p-8 text-center`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isCertInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <div className={glassCardInner} />
                                    <div className={glassShimmer} />
                                    <div className="relative z-10">
                                        <Icon className="w-6 h-6 text-white/25 mx-auto mb-4 group-hover:text-white/60 transition-colors duration-300" />
                                        <p className="text-sm text-white/50 font-medium">{item.label}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    <motion.p
                        className="text-xs text-white/20 text-center mt-8 tracking-[0.15em] uppercase"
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
                {/* Ambient CTA glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none" style={{
                    background: 'radial-gradient(ellipse, rgba(100,100,255,0.04) 0%, transparent 60%)',
                    filter: 'blur(60px)',
                }} />

                <div className="container-studio relative z-10">
                    <motion.div
                        className="max-w-3xl mx-auto text-center"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-3 text-white/40 text-sm tracking-[0.3em] uppercase mb-8 px-5 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl">
                            <span className="w-2 h-2 rounded-full bg-emerald-400/60 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.4)]" />
                            Applications Open
                        </span>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
                            <span className="text-white/90">Ready to Build</span>
                            <br />
                            <span className="text-white/30">With Us?</span>
                        </h2>

                        <p className="text-lg text-white/35 mx-auto max-w-xl mb-12">
                            Submit your application and join the team building the next generation
                            of digital experiences, games, and brands.
                        </p>

                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
                                <ExternalLink className="w-4 h-4" />
                                Apply Now
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </a>

                            <a href="mailto:career.theplotarmour@gmail.com" className={secondaryBtn}>
                                Contact Careers
                                <span className="ml-1 w-0 h-px bg-white transition-all duration-300 group-hover:w-4" />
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
