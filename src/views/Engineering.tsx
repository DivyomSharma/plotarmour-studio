import { Footer } from '@/components/Footer';

import { StudioHeader } from '@/components/StudioHeader';

export default function Engineering() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] flex flex-col justify-between">
      <StudioHeader />
      <div className="container-studio pt-32 pb-20">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">Core Values</span>
          <h1 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-tight text-white">
            Engineering Culture.
          </h1>
          <p className="font-serif text-xl md:text-2xl italic leading-relaxed text-[#86868b] max-w-2xl">
            First-principles, reusable platforms, and Edge deployments are the constraints of our R&D.
          </p>
        </div>

        <div className="h-px bg-white/[0.08] my-12" />

        <div className="space-y-6 max-w-3xl text-sm text-[#86868b] leading-relaxed">
          <p>
            Every product in the PlotArmour holding directory starts with modular blueprints. We standardise on Edge platforms, postgres infrastructure, and secure API boundaries to eliminate custom boilerplates.
          </p>
          <p>
            This constraint allows our small development teams to focus purely on the operational logistics of the industry they are engineering for.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
