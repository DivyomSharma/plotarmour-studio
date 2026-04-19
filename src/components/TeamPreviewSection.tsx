import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useMemo } from 'react';
import { Users, Calendar, Building2, Loader2, AlertCircle, ArrowRight, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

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
    { name: 'Divyom Sharma', profileSlug: 'divyom-sharma', title: 'Founder & MD - PlotArmour', accent: 'from-blue-500/20 to-indigo-500/20' },
    { name: 'Nakshatra Aggarwal', title: 'Co-Founder & CEO - PlotArmour Store', accent: 'from-violet-500/20 to-purple-500/20' },
    { name: 'Rishit Sansanwal', title: 'Co-Founder & CTO - PlotArmour Studio', accent: 'from-emerald-500/20 to-teal-500/20' },
    { name: 'Ujjwal Khera', title: 'COO & Manufacturing Head - Suruchi', accent: 'from-yellow-500/20 to-amber-500/20' },
    { name: 'Ayushmaan Gaur', title: 'Digital Brand Experience - PlotArmour', accent: 'from-amber-500/20 to-orange-500/20' },
    { name: 'Aryan Samantaray', title: 'Creative Director - Aryn', accent: 'from-rose-500/20 to-pink-500/20' },
];

/* ─── CSV Parser ─── */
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
    const parts = dateStr.split('/');
    if (parts.length !== 3) return dateStr;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthIdx = parseInt(parts[1], 10) - 1;
    return `${months[monthIdx] || parts[1]} ${parts[2]}`;
}

function extractDeptShort(dept: string): string {
    const dash = dept.indexOf(' - ');
    return dash > 0 ? dept.substring(0, dash) : dept;
}

/* ─── Compact member card for home page ─── */
function CompactMemberCard({ member, index }: { member: TeamMember; index: number }) {
    return (
        <motion.div
            className="group relative bg-white/[0.03] border border-white/[0.08] rounded-xl p-4 transition-all duration-500 hover:bg-white/[0.06] hover:border-white/[0.12]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/[0.1] flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-white/60">{member.name.charAt(0).toUpperCase()}</span>
                </div>
                <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-white/85 truncate">{member.name}</h4>
                    <p className="text-[11px] text-white/45 truncate">{member.role}</p>
                </div>
            </div>
        </motion.div>
    );
}

/* ═══════════════════════════════════════════════
   HOME PAGE — "Our Team" preview section
   ═══════════════════════════════════════════════ */
export function TeamPreviewSection() {
    const [members, setMembers] = useState<TeamMember[]>([]);
    const [loading, setLoading] = useState(true);
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

    useEffect(() => {
        fetch(SHEET_CSV_URL)
            .then(res => res.ok ? res.text() : Promise.reject('Failed'))
            .then(csv => { setMembers(parseSheetData(csv)); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    // Show max 8 members on home page
    const preview = useMemo(() => members.slice(0, 8), [members]);

    return (
        <section ref={sectionRef} className="py-24 relative" id="team">
            <div className="container-studio relative z-10">
                {/* Section header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className="inline-flex items-center gap-3 text-grey-500 text-sm tracking-[0.3em] uppercase mb-4">
                        <span className="w-8 h-px bg-gradient-to-r from-transparent to-grey-700" />
                        Our Team
                        <span className="w-8 h-px bg-gradient-to-l from-transparent to-grey-700" />
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        The People <span className="text-grey-500">Behind the Worlds.</span>
                    </h2>
                    <p className="text-grey-500 max-w-lg mx-auto text-sm">
                        Leaders and builders driving the next wave of digital experiences at PlotArmour Studio.
                    </p>
                </motion.div>

                {/* ─── Leaders ─── */}
                <motion.div
                    className="mb-12"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="flex items-center gap-3 mb-6">
                        <Crown className="w-3.5 h-3.5 text-amber-400/60" />
                        <span className="text-xs text-grey-400 tracking-[0.25em] uppercase font-medium">Leadership</span>
                        <span className="flex-1 h-px bg-grey-800" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {LEADERS.map((leader, i) => {
                            const CardBody = (
                                <>
                                    {/* Accent gradient */}
                                    <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${leader.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
                                    <div className="relative z-10">
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-white/[0.1] to-white/[0.04] border border-white/[0.1] flex items-center justify-center mb-3">
                                            <span className="text-base font-bold text-white/70">{leader.name.charAt(0)}</span>
                                        </div>
                                        <h3 className="text-sm font-bold text-white/90 mb-0.5">{leader.name}</h3>
                                        <p className="text-[11px] text-white/45">{leader.title}</p>
                                        {leader.profileSlug && <p className="text-[11px] text-blue-300/80 mt-2">Open profile →</p>}
                                    </div>
                                </>
                            );

                            return (
                                <motion.div
                                    key={leader.name}
                                    className="group relative bg-white/[0.03] border border-white/[0.08] rounded-xl p-5 transition-all duration-500 hover:bg-white/[0.06] hover:border-white/[0.15]"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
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

                {/* ─── Team members preview ─── */}
                {loading ? (
                    <div className="flex items-center justify-center py-8">
                        <Loader2 className="w-5 h-5 text-grey-600 animate-spin" />
                    </div>
                ) : preview.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <Users className="w-3.5 h-3.5 text-white/30" />
                            <span className="text-xs text-grey-400 tracking-[0.25em] uppercase font-medium">Team Members</span>
                            <span className="flex-1 h-px bg-grey-800" />
                            <span className="text-xs text-grey-600">{members.length} total</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            {preview.map((m, i) => (
                                <CompactMemberCard key={`${m.name}-${i}`} member={m} index={i} />
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* ─── View all CTA ─── */}
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    <Link
                        to="/team"
                        className="group inline-flex items-center gap-2 text-sm text-grey-400 tracking-wide hover:text-white transition-colors duration-300 px-6 py-3 rounded-xl border border-grey-800 hover:border-grey-600"
                    >
                        View Full Team
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
