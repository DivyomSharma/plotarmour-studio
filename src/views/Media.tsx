import { Footer } from '@/components/Footer';

import { StudioHeader } from '@/components/StudioHeader';

export default function Media() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] flex flex-col justify-between">
      <StudioHeader />
      <div className="container-studio pt-32 pb-20">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">Media Drops</span>
          <h1 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-tight text-white">
            Media & visuals releases.
          </h1>
        </div>

        <div className="h-px bg-white/[0.08] my-12" />

        <div className="rounded-xl border border-white/[0.08] p-12 text-center bg-neutral-950">
          <p className="font-serif text-lg italic text-[#86868b]">
            Official photography, diagram catalogs, and design drops are handled directly inside the active R&D sprint paths.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
