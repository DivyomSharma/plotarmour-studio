'use client';

import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from '@/components/RouterLink';
import { Eyebrow as PageEyebrow } from '@/components/Eyebrow';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Seo } from '@/components/Seo';
import { INTERNSHIP_ROLES, type InternshipRole } from '@/content/studio';
import { DEFAULT_SITE_URL } from '@/lib/site';

const list = (items: string[]) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

/** Google for Jobs structured data, built only from facts the page itself states. */
const jobPosting = (role: InternshipRole) => ({
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: role.title,
  description: `<p>${role.pitch}</p><h3>What you'll do</h3>${list(role.responsibilities)}<h3>What we're looking for</h3>${list(role.lookingFor)}`,
  datePosted: role.postedAt,
  employmentType: 'INTERN',
  hiringOrganization: {
    '@type': 'Organization',
    name: 'PlotArmour Studio',
    sameAs: DEFAULT_SITE_URL,
    logo: `${DEFAULT_SITE_URL}/logo-mark.png`,
  },
  jobLocationType: 'TELECOMMUTE',
  applicantLocationRequirements: { '@type': 'Country', name: 'IN' },
});

const transition = { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const };

const roleSections: { key: 'responsibilities' | 'lookingFor' | 'goodToHave' | 'workedOn' | 'evaluation'; title: string }[] = [
  { key: 'responsibilities', title: "What you'll do" },
  { key: 'lookingFor', title: "What we're looking for" },
  { key: 'goodToHave', title: 'Good to have' },
  { key: 'workedOn', title: "What you'll actually work on" },
  { key: 'evaluation', title: "How you'll be evaluated" },
];

const InternRoleDetail = () => {
  const { role: slug } = useParams<{ role: string }>();
  const role = INTERNSHIP_ROLES.find((r) => r.slug === slug);

  if (!role) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
        <Seo
          title="Role not found · PlotArmour Studio"
          description="This internship role isn't open right now."
          path={`/intern/${slug ?? ''}`}
          robots="noindex, follow"
        />
        <SiteHeader />
        <section className="relative pt-32 md:pt-36">
          <div className="container-studio relative z-10">
            <div className="studio-panel p-8 md:p-10">
              <PageEyebrow>Role Not Found</PageEyebrow>
              <h1 className="mt-4 font-display text-3xl leading-tight text-white md:text-4xl">
                That role isn't open right now.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#bcc3cc]">
                Check the current open roles, or reach out directly about a future track.
              </p>
              <Link href="/intern" className="studio-button studio-button-secondary mt-6">
                <ArrowLeft className="h-4 w-4" />
                Back to open roles
              </Link>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <Seo
        title={`${role.title} (Paid, Remote) · PlotArmour Studio`}
        description={`${role.pitch} A paid, remote internship at PlotArmour Studio.`}
        path={`/intern/${role.slug}`}
        schema={jobPosting(role)}
      />
      <div className="studio-noise" />
      <SiteHeader />

      <section className="relative pt-32 md:pt-36">
        <div className="container-studio relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={transition}>
            <Link
              href="/intern"
              className="inline-flex items-center gap-2 text-sm text-[#8f96a3] transition-colors duration-200 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              All open roles
            </Link>

            <p className="mt-6 text-[11px] uppercase tracking-[0.32em] text-[#8f96a3]">
              {role.category}
              {role.priority ? ` · ${role.priority}` : ''}
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-[3rem] leading-[0.94] tracking-[-0.04em] text-white sm:text-[3.8rem] lg:text-[4.6rem]">
              {role.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c2c8d0]">{role.pitch}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {['Remote', 'Paid', '1–6 Months'].map((meta) => (
                <span
                  key={meta}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#c2c8d0]"
                >
                  {meta}
                </span>
              ))}
            </div>

            <div className="studio-hero-actions mt-8">
              <a href="/intern/apply" className="studio-button studio-button-primary">
                Apply for this role
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-14 md:py-18">
        <div className="container-studio relative z-10 grid gap-8 lg:grid-cols-2">
          {roleSections.map((section, index) => (
            <motion.article
              key={section.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ ...transition, delay: Math.min(index * 0.05, 0.2) }}
              className="studio-panel p-6 md:p-7"
            >
              <h2 className="font-display text-2xl leading-none text-white">{section.title}</h2>
              <ul className="mt-5 grid gap-3">
                {role[section.key].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#bcc3cc]">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="relative pb-16 pt-8 md:pb-24">
        <div className="container-studio relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={transition}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(115deg,rgba(255,122,56,0.16),rgba(7,11,16,0.96)_40%,rgba(44,183,204,0.12))] p-8 md:p-10 lg:p-14"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <PageEyebrow>Apply</PageEyebrow>
                <h2 className="max-w-2xl font-display text-4xl leading-[0.94] tracking-[-0.045em] text-white md:text-5xl">
                  Ready to work on this?
                </h2>
              </div>
              <div className="studio-hero-actions">
                <a href="/intern/apply" className="studio-button studio-button-primary">
                  Apply for this role
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link href="/intern" className="studio-button studio-button-ghost">
                  All open roles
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

export default InternRoleDetail;
