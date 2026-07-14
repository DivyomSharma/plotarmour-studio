import { Footer } from '@/components/Footer';

const research = [
  { id: 'R-098', title: 'Compliance and Trust Boundaries in high-density staffing markets.' },
  { id: 'R-095', title: 'Telemetry sync optimization gateway inside automotive lines.' },
  { id: 'R-092', title: 'Venture Architectures: Enabling small cores to run scale holdings.' },
];

import { StudioHeader } from '@/components/StudioHeader';

export default function Research() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] flex flex-col justify-between">
      <StudioHeader />
      <div className="container-studio pt-32 pb-20">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">Research Library</span>
          <h1 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-tight text-white">
            Published reports & operational maps.
          </h1>
        </div>

        <div className="h-px bg-white/[0.08] my-12" />

        <div className="space-y-6">
          {research.map((r) => (
            <div key={r.id} className="flex gap-6 border-b border-white/[0.08] pb-6 last:border-0">
              <span className="font-mono text-xs text-[#86868b]">{r.id}</span>
              <h3 className="font-serif text-xl font-semibold text-white">{r.title}</h3>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
