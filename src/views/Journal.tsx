import { Footer } from '@/components/Footer';

const journal = [
  { slug: 'reusable-infrastructure', date: 'July 2026', title: 'Speeding up venture scaling by building shared codebase platforms.' },
  { slug: 'validation-methods', date: 'June 2026', title: 'Why operational validation beats market research every single time.' },
];

import { StudioHeader } from '@/components/StudioHeader';

export default function Journal() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] flex flex-col justify-between">
      <StudioHeader />
      <div className="container-studio pt-32 pb-20">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">Essays</span>
          <h1 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-tight text-white">
            Writing & Updates.
          </h1>
        </div>

        <div className="h-px bg-white/[0.08] my-12" />

        <div className="space-y-6">
          {journal.map((j) => (
            <div key={j.slug} className="flex gap-8 border-b border-white/[0.08] pb-6 last:border-0">
              <span className="font-mono text-xs text-[#86868b]">{j.date}</span>
              <h3 className="font-serif text-xl font-bold text-white hover:underline cursor-pointer">{j.title}</h3>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
