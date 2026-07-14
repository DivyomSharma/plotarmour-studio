import { Footer } from '@/components/Footer';

const ventures = [
  { slug: 'keystone', name: 'Keystone', category: 'Workforce Platform' },
  { slug: 'verity', name: 'Verity', category: 'Distributed Operations' },
  { slug: 'veda', name: 'VEDA', category: 'Factory OS' },
  { slug: 'convoke', name: 'Convoke', category: 'Talent Ecosystem' },
];

import { StudioHeader } from '@/components/StudioHeader';

export default function Ventures() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] flex flex-col justify-between">
      <StudioHeader />
      <div className="container-studio pt-32 pb-20">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">Ventures</span>
          <h1 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-tight text-white">
            Our Portfolio holdings.
          </h1>
        </div>

        <div className="h-px bg-white/[0.08] my-12" />

        <div className="grid gap-6 sm:grid-cols-2">
          {ventures.map((v) => (
            <div key={v.slug} className="editorial-card rounded-2xl border border-white/[0.08] overflow-hidden bg-neutral-950 flex flex-col justify-between min-h-[220px]">
              <div className="aspect-[16/10] w-full bg-neutral-900 overflow-hidden border-b border-white/[0.08]">
                <img src={`/companies/${v.slug}.png`} alt={v.name} className="w-full h-full object-cover grayscale" />
              </div>
              <div className="p-6">
                <span className="font-mono text-[10px] uppercase text-[#86868b]">{v.category}</span>
                <h3 className="font-serif text-xl font-bold text-white mt-2">{v.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
