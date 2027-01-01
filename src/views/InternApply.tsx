'use client';

import { motion } from 'motion/react';
import Link from '@/components/RouterLink';
import { Eyebrow as PageEyebrow } from '@/components/Eyebrow';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/site/SiteHeader';
import { InternshipApplicationForm } from '@/components/forms/InternshipApplicationForm';

const transition = { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const };

const InternApply = () => {
  return (
    <main id="main" className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="studio-noise" />
      <SiteHeader />

      <section className="relative pb-20 pt-[76px] md:pb-24">
        <div className="container-studio relative z-10 grid gap-12 pt-14 md:pt-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
          >
            <PageEyebrow>Apply</PageEyebrow>
            <h1 className="max-w-xl font-display text-4xl leading-[0.94] tracking-[-0.04em] text-white md:text-6xl">
              Show us what
              <br />
              you can do.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#c2c8d0]">
              Applications are read by the team building the work, not a recruiter queue. Bring
              something you're good at — we'll give you something real to work on.
            </p>
            <div className="studio-hero-actions mt-8">
              <Link href="/intern" className="studio-button studio-button-secondary">
                Back to Internships
              </Link>
              <Link href="/team" className="studio-button studio-button-ghost">
                Meet the Team
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.1 }}
          >
            <InternshipApplicationForm />
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default InternApply;
