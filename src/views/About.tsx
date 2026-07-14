import { motion } from 'framer-motion';
import { Footer } from '@/components/Footer';

import { StudioHeader } from '@/components/StudioHeader';

export default function About() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] flex flex-col justify-between">
      <StudioHeader />
      <div className="container-studio pt-32 pb-20">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">About Studio</span>
          <h1 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-tight text-white">
            The Innovation & Venture Building Engine.
          </h1>
          <p className="font-serif text-xl md:text-2xl italic leading-relaxed text-[#86868b] max-w-2xl">
            We identify operational bottlenecks in large sectors and build infrastructure software to resolve them.
          </p>
        </div>

        <div className="h-px bg-white/[0.08] my-12" />

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-4 text-[#86868b] text-sm leading-relaxed">
            <p>
              PlotArmour Studio operates entirely on a proprietary capital model, building and scaling companies from scratch rather than consulting or pitching ideas.
            </p>
            <p>
              By leveraging shared infrastructure, blueprints, and agent pipelines, we reduce the time-to-market for major industrial platforms from years to seasons.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
