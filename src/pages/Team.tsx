import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Users, Calendar, Building2, Loader2, AlertCircle, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '@/components/Footer';

const SHEET_CSV_URL =
    'https://docs.google.com/spreadsheets/d/1QbWAjn3aVOemm-IkFzN9Lg6dJQDwJWaxiMulvBtf4aA/gviz/tq?tqx=out:csv&gid=1633769344';

interface TeamMember {
    name: string;
    role: string;
    department: string;
    startDate: string;
}

/* ─── Leaders hard-coded ─── */
interface Leader {
    name: string;
    title: string;
    accent: string;
    profileSlug?: string;
}

const LEADERS: Leader[] = [
    { name: 'Divyom Sharma', profileSlug: 'divyom-sharma', title: 'Founder & MD — PlotArmour', accent: 'from-blue-500/20 to-indigo-500/20' },
    { name: 'Nakshatra Aggarwal', title: 'Co-Founder & CEO — PlotArmour Store', accent: 'from-violet-500/20 to-purple-500/20' },
    { name: 'Rishit Sansanwal', title: 'Co-Founder & CTO — PlotArmour Studio', accent: 'from-emerald-500/20 to-teal-500/20' },
    { name: 'Ujjwal Khera', title: 'Co-Founder & COO — Suruchi', accent: 'from-yellow-500/20 to-amber-500/20' },
    { name: 'Ayushmaan Gaur', title: 'Digital Brand Experience — Elev8 Media', accent: 'from-amber-500/20 to-orange-500/20' },
    { name: 'Aryan Samantaray', title: 'Creative Director — Aryn', accent: 'from-rose-500/20 to-pink-500/20' },
];

/* ─── CSV Parser (handles quoted fields) ─── */
function parseCSVRow(row: string): string[] {
    const fields: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < row.length; i++) {
        const ch = row[i];
        if (ch === '"') {
            if (inQuotes && row[i + 1] === '"') { current += '"'; i++; }
            else inQuotes = !inQuotes;
        } else if (ch === ',' && !inQuotes) {
            fields.push(current.trim());
            current = '';
        } else {
            current += ch;
        }
    }
    fields.push(current.trim());
    return fields;
}

function parseSheetData(csv: string): TeamMember[] {
    const lines = csv.split('\n').filter(l => l.trim());
    if (lines.length < 2) return [];

    // Skip header row (index 0)
    return lines.slice(1).map(line => {
        const cols = parseCSVRow(line);
        return {
            name: cols[2] || '',
            role: cols[5] || '',
            department: cols[6] || '',
            startDate: cols[7] || '',
        };
    }).filter(m => {
        const n = m.name.trim();
        // Filter out empty names and specific leaders who are already in the LEADERS array
        if (!n) return false;
        if (n.toLowerCase() === 'divyom sharma' ||
            n.toLowerCase() === 'rishit sansanwal' ||
            n.toLowerCase() === 'ujjwal khera') return false;
        return true;
    });
}

function formatDate(dateStr: string): string {
    if (!dateStr) return '';
    // Format: DD/MM/YYYY → "Mar 2026"
    const parts = dateStr.split('/');
    if (parts.length !== 3) return dateStr;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthIdx = parseInt(parts[1], 10) - 1;
    return `${months[monthIdx] || parts[1]} ${parts[2]}`;
}

function extractDeptShort(dept: string): string {
    // "Elev8 Media - Development and Marketing Department" → "Elev8 Media"
    const dash = dept.indexOf(' - ');
    return dash > 0 ? dept.substring(0, dash) : dept;
}

/* ─── Member Card ─── */
function MemberCard({ member, index }: { member: TeamMember; index: number }) {
    return (
        <motion.div
            className="group relative bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 transition-all duration-500 hover:bg-white/[0.06] hover:border-white/[0.15]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
            {/* Inner gradient */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.04] via-transparent to-white/[0.01] pointer-events-none" />

            <div className="relative z-10">
                {/* Avatar placeholder */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/[0.1] flex items-center justify-center mb-4">
                    <span className="text-lg font-bold text-white/60">
                        {member.name.charAt(0).toUpperCase()}
                    </span>
                </div>

                <h3 className="text-base font-bold text-white/90 mb-1">{member.name}</h3>
                <p className="text-sm text-white/60 mb-3">{member.role}</p>

                <div className="flex items-center gap-4 text-[11px] text-white/40 tracking-wide">
                    <span className="inline-flex items-center gap-1.5">
                        <Building2 className="w-3 h-3" />
                        {extractDeptShort(member.department)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        {formatDate(member.startDate)}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}

/* ─── MAIN PAGE ─── */
const Team = () => {
    const [members, setMembers] = useState<TeamMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const headerRef = useRef(null);
    const isHeaderInView = useInView(headerRef, { once: true, margin: '-80px' });

    useEffect(() => {
        fetch(SHEET_CSV_URL)
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch team data');
                return res.text();
            })
            .then(csv => {
                const parsed = parseSheetData(csv);
                setMembers(parsed);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message || 'Something went wrong');
                setLoading(false);
            });
    }, []);

    // Group by department
    const grouped = useMemo(() => {
        const map = new Map<string, TeamMember[]>();
        members.forEach(m => {
            const dept = extractDeptShort(m.department);
            if (!map.has(dept)) map.set(dept, []);
            map.get(dept)!.push(m);
        });

        return Array.from(map.entries());
    }, [members]);

    return (
        <main className="relative bg-[#050508] text-white font-chakra min-h-screen">
            {/* Back nav */}
            <motion.div
                className="fixed top-6 left-6 z-50"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-xs text-white/70 tracking-[0.2em] uppercase hover:text-white transition-colors duration-300 group px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm"
                >
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                    Studio
                </Link>
            </motion.div>

            {/* ─── Header ─── */}
            <section className="pt-32 pb-16 relative" ref={headerRef}>
                <div className="container-studio relative z-10">
                    <motion.div
                        className="max-w-3xl mx-auto text-center"
                        initial={{ opacity: 0, y: 30 }}
                        animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-3 text-white/60 text-sm tracking-[0.3em] uppercase mb-6">
                            <span className="w-8 h-px bg-gradient-to-r from-transparent to-white/20" />
                            Our Team
                            <span className="w-8 h-px bg-gradient-to-l from-transparent to-white/20" />
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                            The People <span className="text-white/60">Behind the Worlds.</span>
                        </h1>
                        <p className="text-lg text-white/50 max-w-xl mx-auto">
                            Meet the team building the next generation of digital experiences, games, and brands at PlotArmour Studio.
                        </p>

                        {/* Counter */}
                        {!loading && !error && (
                            <motion.div
                                className="mt-8 inline-flex items-center gap-2 text-sm text-white/40 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06]"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                <Users className="w-4 h-4" />
                                {members.length} member{members.length !== 1 ? 's' : ''}
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            </section>

            {/* ─── Content ─── */}
            <section className="pb-32 relative">
                <div className="container-studio relative z-10">

                    {/* ─── Leaders ─── */}
                    <motion.div
                        className="mb-16"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <Crown className="w-4 h-4 text-amber-400/60" />
                            <span className="text-xs text-white/40 tracking-[0.25em] uppercase font-medium">Leadership</span>
                            <span className="flex-1 h-px bg-white/[0.06]" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {LEADERS.map((leader, i) => {
                                const CardBody = (
                                    <>
                                        {/* Accent gradient */}
                                        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${leader.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
                                        <div className="relative z-10">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/[0.1] to-white/[0.04] border border-white/[0.1] flex items-center justify-center mb-4">
                                                <span className="text-lg font-bold text-white/70">{leader.name.charAt(0)}</span>
                                            </div>
                                            <h3 className="text-base font-bold text-white/90 mb-1">{leader.name}</h3>
                                            <p className="text-[12px] text-white/50">{leader.title}</p>
                                            {leader.profileSlug && <p className="text-[11px] text-blue-300/80 mt-3">Open profile →</p>}
                                        </div>
                                    </>
                                );

                                return (
                                    <motion.div
                                        key={leader.name}
                                        className="group relative bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 transition-all duration-500 hover:bg-white/[0.06] hover:border-white/[0.15]"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: '-40px' }}
                                        transition={{ duration: 0.5, delay: i * 0.08 }}
                                    >
                                        {leader.profileSlug ? (
                                            <Link to={`/team/${leader.profileSlug}`} className="block">
                                                {CardBody}
                                            </Link>
                                        ) : CardBody}
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Loading */}
                    {loading && (
                        <div className="flex items-center justify-center py-20">
                            <Loader2 className="w-6 h-6 text-white/40 animate-spin" />
                            <span className="ml-3 text-sm text-white/40 tracking-wide">Loading team data...</span>
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <AlertCircle className="w-8 h-8 text-red-400/60 mb-4" />
                            <p className="text-sm text-white/50 mb-2">Could not load team data</p>
                            <p className="text-xs text-white/30">{error}</p>
                        </div>
                    )}

                    {/* Grouped by department */}
                    {!loading && !error && grouped.map(([dept, deptMembers], gi) => (
                        <motion.div
                            key={dept}
                            className="mb-16 last:mb-0"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: gi * 0.1 }}
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-xs text-white/40 tracking-[0.25em] uppercase font-medium">{dept}</span>
                                <span className="flex-1 h-px bg-white/[0.06]" />
                                <span className="text-xs text-white/25">{deptMembers.length}</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {deptMembers.map((member, mi) => (
                                    <MemberCard key={`${member.name}-${mi}`} member={member} index={mi} />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default Team;
