import { motion } from 'framer-motion';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, Calendar, Crown, Loader2, Mail, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '@/components/Footer';
import { Seo } from '@/components/Seo';
import { DEFAULT_SITE_URL } from '@/lib/site';

const SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/1QbWAjn3aVOemm-IkFzN9Lg6dJQDwJWaxiMulvBtf4aA/gviz/tq?tqx=out:csv&gid=1633769344';

interface TeamMember {
  name: string;
  role: string;
  department: string;
  startDate: string;
}

interface Leader {
  name: string;
  title: string;
  team: string;
}

const leaders: Leader[] = [
  { name: 'Divyom Sharma', title: 'Founder & MD', team: 'PlotArmour' },
  { name: 'Nakshatra Aggarwal', title: 'Co-Founder & CEO', team: 'PlotArmour Store' },
  { name: 'Rishit Sansanwal', title: 'Co-Founder & CTO', team: 'PlotArmour Studio' },
  { name: 'Ujjwal Khera', title: 'Co-Founder & COO', team: 'Suruchi' },
  { name: 'Ayushmaan Gaur', title: 'Digital Brand Experience', team: 'Elev8 Media' },
  { name: 'Aryan Samantaray', title: 'Creative Director', team: 'Aryn' },
];

const transition = { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const };

function parseCSVRow(row: string): string[] {
  const fields: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < row.length; i += 1) {
    const char = row[i];

    if (char === '"') {
      if (inQuotes && row[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      fields.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  fields.push(current.trim());
  return fields;
}

function extractDepartment(department: string): string {
  const separator = department.indexOf(' - ');
  return separator > 0 ? department.slice(0, separator) : department;
}

function parseSheetData(csv: string): TeamMember[] {
  const lines = csv.split('\n').filter((line) => line.trim());
  if (lines.length < 2) return [];

  return lines
    .slice(1)
    .map((line) => {
      const columns = parseCSVRow(line);
      return {
        name: columns[2] || '',
        role: columns[5] || '',
        department: columns[6] || '',
        startDate: columns[7] || '',
      };
    })
    .filter((member) => {
      const normalized = member.name.trim().toLowerCase();
      if (!normalized) return false;

      return !['divyom sharma', 'rishit sansanwal', 'ujjwal khera'].includes(normalized);
    });
}

function formatDate(dateString: string): string {
  if (!dateString) return 'Active';

  const [day, month, year] = dateString.split('/');
  if (!day || !month || !year) return dateString;

  const date = new Date(Number(year), Number(month) - 1, Number(day));
  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

function TeamEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-4 text-[11px] uppercase tracking-[0.42em] text-[#8f96a3]">
      <span className="h-px w-10 bg-white/[0.18]" />
      <span>{children}</span>
    </div>
  );
}

function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ ...transition, delay: Math.min(index * 0.04, 0.18) }}
      className="studio-panel p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-[1.4rem] leading-none text-white">{member.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#b9c0c9]">{member.role}</p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-sm text-white/70">
          {member.name.charAt(0).toUpperCase()}
        </div>
      </div>

      <div className="mt-5 grid gap-3 text-[11px] uppercase tracking-[0.26em] text-[#8c95a1] sm:grid-cols-2">
        <div className="flex items-center gap-2">
          <Building2 className="h-3.5 w-3.5" />
          <span>{extractDepartment(member.department)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formatDate(member.startDate)}</span>
        </div>
      </div>
    </motion.article>
  );
}

const Team = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const teamSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'PlotArmour Studio Team',
    url: `${DEFAULT_SITE_URL}/team`,
    description:
      'Meet the leadership and active operators behind PlotArmour Studio across product, design, engineering, operations, and brand execution.',
    isPartOf: {
      '@type': 'WebSite',
      name: 'PlotArmour Studio',
      url: DEFAULT_SITE_URL,
    },
    about: {
      '@type': 'Organization',
      name: 'PlotArmour Studio',
      url: DEFAULT_SITE_URL,
    },
  };

  useEffect(() => {
    fetch(SHEET_CSV_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch team data');
        }
        return response.text();
      })
      .then((csv) => {
        setMembers(parseSheetData(csv));
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message || 'Something went wrong');
        setLoading(false);
      });
  }, []);

  const groupedMembers = useMemo(() => {
    const groups = new Map<string, TeamMember[]>();

    members.forEach((member) => {
      const department = extractDepartment(member.department) || 'Studio';
      const existing = groups.get(department) ?? [];
      existing.push(member);
      groups.set(department, existing);
    });

    return Array.from(groups.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [members]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <Seo
        title="PlotArmour Studio Team | Builders Behind the Work"
        description="Meet the PlotArmour Studio team across leadership, design, engineering, operations, and product execution."
        path="/team"
        image="/banner.png"
        schema={teamSchema}
      />
      <div className="studio-noise" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,120,64,0.1),transparent_30%),radial-gradient(circle_at_88%_14%,rgba(78,194,216,0.08),transparent_24%),linear-gradient(180deg,#06080c_0%,#05070a_100%)]" />

      <motion.div
        className="fixed left-6 top-6 z-50"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={transition}
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/[0.4] px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/80 backdrop-blur-xl transition-colors duration-200 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Studio
        </Link>
      </motion.div>

      <section className="relative pt-32 md:pt-36">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end"
          >
            <div className="max-w-4xl">
              <TeamEyebrow>Team</TeamEyebrow>
              <h1 className="max-w-3xl font-display text-[3.1rem] leading-[0.9] tracking-[-0.045em] text-white sm:text-[4.3rem] lg:text-[5.8rem]">
                The builders
                <br />
                behind the work.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c2c8d0]">
                The Studio team spans product, design, engineering, operations, and brand execution.
                This page keeps the focus on the people shipping the system.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="studio-panel p-5">
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">Leadership</p>
                <p className="mt-3 font-display text-4xl leading-none text-white">{leaders.length}</p>
                <p className="mt-2 text-sm text-[#bcc3cc]">Core operators across the active PlotArmour network.</p>
              </div>
              <div className="studio-panel p-5">
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">Live Roster</p>
                <p className="mt-3 font-display text-4xl leading-none text-white">
                  {loading ? '...' : members.length}
                </p>
                <p className="mt-2 text-sm text-[#bcc3cc]">Additional team members pulled from the active internal sheet.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-14 md:py-18">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="studio-panel grid gap-5 p-7 md:grid-cols-3 md:p-8"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">Execution</p>
              <p className="mt-3 text-base leading-relaxed text-[#d3d9df]">
                Cross-functional work handled inside one system instead of split across disconnected teams.
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">Coverage</p>
              <p className="mt-3 text-base leading-relaxed text-[#d3d9df]">
                Leadership, internal operators, and department-level builders visible in one place.
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">Growth</p>
              <p className="mt-3 text-base leading-relaxed text-[#d3d9df]">
                Team growth connects directly back to products, brands, systems, and internship intake.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-14 md:py-18">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="pb-8"
          >
            <TeamEyebrow>Leadership</TeamEyebrow>
            <h2 className="font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
              Core operators driving the Studio.
            </h2>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {leaders.map((leader, index) => (
              <motion.article
                key={leader.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ ...transition, delay: Math.min(index * 0.05, 0.2) }}
                className="studio-panel p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-[1.6rem] leading-none text-white">{leader.name}</p>
                    <p className="mt-2 text-sm uppercase tracking-[0.22em] text-[#8f96a3]">{leader.team}</p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#ffb16b]/20 bg-[#ffb16b]/10 text-[#ffcf9d]">
                    <Crown className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-5 text-base leading-relaxed text-[#bcc3cc]">{leader.title}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-14 md:py-18">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="pb-8"
          >
            <TeamEyebrow>Active Team</TeamEyebrow>
            <h2 className="max-w-3xl font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
              Department-level builders across the system.
            </h2>
          </motion.div>

          {loading ? (
            <div className="studio-panel flex items-center justify-center gap-3 p-10 text-[#c2c8d0]">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Loading team data…</span>
            </div>
          ) : null}

          {!loading && error ? (
            <div className="studio-panel p-8">
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#ffbf91]">Team Data Unavailable</p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#d4dae1]">
                The live roster could not be loaded right now. You can still use the leadership section
                above or contact the Studio directly.
              </p>
              <p className="mt-3 text-sm text-[#8f96a3]">{error}</p>
            </div>
          ) : null}

          {!loading && !error ? (
            <div className="space-y-10">
              {groupedMembers.map(([department, departmentMembers], groupIndex) => (
                <motion.section
                  key={department}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ ...transition, delay: Math.min(groupIndex * 0.04, 0.16) }}
                >
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">Department</p>
                      <h3 className="mt-2 font-display text-[2rem] leading-none text-white">{department}</h3>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-[#bcc3cc]">
                      {departmentMembers.length} members
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {departmentMembers.map((member, memberIndex) => (
                      <MemberCard key={`${department}-${member.name}-${memberIndex}`} member={member} index={memberIndex} />
                    ))}
                  </div>
                </motion.section>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="relative pb-16 pt-8 md:pb-24">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={transition}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(115deg,rgba(255,122,56,0.14),rgba(7,11,16,0.96)_40%,rgba(44,183,204,0.12))] p-8 md:p-10 lg:p-14"
          >
            <TeamEyebrow>Next Move</TeamEyebrow>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <h2 className="max-w-4xl font-display text-4xl leading-[0.92] tracking-[-0.045em] text-white md:text-6xl">
                  Meet the team,
                  <br />
                  then build with it.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d4d9df]">
                  Looking to join the system or work alongside it? Head to internships or contact the Studio directly.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <Link to="/intern" className="studio-button studio-button-primary">
                  Internships
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="mailto:career.theplotarmour@gmail.com" className="studio-button studio-button-secondary">
                  <Mail className="h-4 w-4" />
                  Contact Careers
                </a>
                <Link to="/" className="studio-button studio-button-ghost">
                  Back to Studio
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Team;
