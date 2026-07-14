import { Footer } from '@/components/Footer';

import { StudioHeader } from '@/components/StudioHeader';

export default function DesignSystem() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] flex flex-col justify-between">
      <StudioHeader />
      <div className="container-studio pt-32 pb-20">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">Specs</span>
          <h1 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-tight text-white">
            Design System specifications.
          </h1>
        </div>

        <div className="h-px bg-white/[0.08] my-12" />

        <div className="space-y-8 max-w-2xl">
          <div>
            <h3 className="font-mono text-xs uppercase text-[#86868b] mb-2">Display Typeface</h3>
            <p className="font-display text-4xl italic text-white">Instrument Serif Italic</p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase text-[#86868b] mb-2">Serif Typeface</h3>
            <p className="font-serif text-3xl font-bold text-white">Newsreader</p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase text-[#86868b] mb-2">Body/UI Typeface</h3>
            <p className="font-body text-xl text-white">Inter Tight</p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase text-[#86868b] mb-2">Mono/System Typeface</h3>
            <p className="font-mono text-sm text-white">JetBrains Mono</p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
