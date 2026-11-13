'use client';

import { motion } from 'framer-motion';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { ArrowRight, Building2, Calendar, Linkedin, Loader2, Mail, Users } from 'lucide-react';
import Link from '@/components/RouterLink';
import { Footer } from '@/components/Footer';
import { Seo } from '@/components/Seo';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Eyebrow } from '@/components/Eyebrow';
import { formatSheetDate } from '@/lib/utils';
import { DEFAULT_SITE_URL } from '@/lib/site';
import { FOUNDERS_OFFICE, LEADERSHIP, OTHER_LEADERSHIP, type Leader } from '@/content/studio';

const SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/1QbWAjn3aVOemm-IkFzN9Lg6dJQDwJWaxiMulvBtf4aA/gviz/tq?tqx=out:csv&gid=1633769344';

interface TeamMember {
  name: string;
  role: string;
  department: string;
  startDate: string;
}

const LEADER_NAMES = new Set(LEADERSHIP.map((leader) => leader.name.toLowerCase()));

const transition = { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const };

/** Person entities for the Founders' Office — only name, title and LinkedIn, nothing inferred. */
const teamSchema = {
  '@context': 'https://schema.org',
  '@graph': FOUNDERS_OFFICE.map((person) => ({
    '@type': 'Person',
    '@id': `${DEFAULT_SITE_URL}/team#${person.name.toLowerCase().replace(/\s+/g, '-')}`,
    name: person.name,
    jobTitle: person.title,
    ...(person.linkedin ? { sameAs: [person.linkedin] } : {}),
    worksFor: { '@id': `${DEFAULT_SITE_URL}/#org` },
  })),
};

const initialsOf = (name: string) =>
  name
    .split(' ')
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();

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

      return !LEADER_NAMES.has(normalized);
    });
}

function formatDate(dateString: string): string {
  return formatSheetDate(dateString, 'Active');
}

function TeamEyebrow({ children }: { children: ReactNode }) {
  return <Eyebrow>{children}</Eyebrow>;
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

function FounderCard({ leader, index }: { leader: Leader; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ ...transition, delay: Math.min(index * 0.04, 0.16) }}
      className="studio-panel group relative flex flex-col p-6"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-white/[0.1] to-white/[0.03] transition-transform duration-500 group-hover:scale-105">
        <span className="font-display text-2xl text-white/85">{initialsOf(leader.name)}</span>
      </div>
      <h3 className="mt-5 font-display text-xl leading-none text-white md:text-2xl">{leader.name}</h3>
      <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#8f96a3]">{leader.title}</p>
      {leader.linkedin ? (
        <a
          href={leader.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${leader.name} on LinkedIn (opens in a new tab)`}
          className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded text-sm text-[#c2c8d0] transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 after:absolute after:inset-0 after:content-['']"
        >
          <Linkedin className="h-4 w-4" aria-hidden="true" />
          LinkedIn
        </a>
      ) : null}
    </motion.article>
  );
}

const Team = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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
        title="Team · PlotArmour"
        description="PlotArmour's Founders' Office and leadership: the people building the Store, the Studio and every venture."
        path="/team"
        schema={teamSchema}
      />
      <SiteHeader />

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
                <p className="mt-3 font-display text-4xl leading-none text-white">{LEADERSHIP.length}</p>
                <p className="mt-2 text-sm text-[#bcc3cc]">The people responsible for building and operating PlotArmour.</p>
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
            <TeamEyebrow>Founders' Office</TeamEyebrow>
            <h2 className="font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
              The founders and operating leads.
            </h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOUNDERS_OFFICE.map((leader, index) => (
              <FounderCard key={leader.name} leader={leader} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="pb-8 pt-16 md:pt-20"
          >
            <TeamEyebrow>Leadership</TeamEyebrow>
            <h2 className="font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-5xl">
              The people responsible for building and operating PlotArmour.
            </h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OTHER_LEADERSHIP.map((leader, index) => {
              const initials = initialsOf(leader.name);

              return (
                <motion.div
                  key={leader.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ ...transition, delay: Math.min(index * 0.04, 0.16) }}
                  className="studio-panel group relative overflow-hidden p-6"
                >
                  <p className="font-mono text-xs text-[#8f96a3]">{String(index + FOUNDERS_OFFICE.length + 1).padStart(2, '0')}</p>
                  <div className="mt-5 flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-white/[0.1] to-white/[0.03] transition-transform duration-500 group-hover:scale-105">
                    <span className="font-display text-2xl text-white/85">{initials}</span>
                  </div>
                  <p className="mt-5 font-display text-xl leading-none text-white md:text-2xl">{leader.name}</p>
                  <span className="mt-2 inline-block text-xs uppercase tracking-[0.22em] text-[#8f96a3]">{leader.title}</span>
                </motion.div>
              );
            })}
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

              <div className="studio-hero-actions lg:flex-col lg:items-stretch">
                <Link href="/intern" className="studio-button studio-button-primary">
                  Internships
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="mailto:career.theplotarmour@gmail.com" className="studio-button studio-button-secondary">
                  <Mail className="h-4 w-4" />
                  Contact Careers
                </a>
                <Link href="/" className="studio-button studio-button-ghost">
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
