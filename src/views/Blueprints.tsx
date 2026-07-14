import { Footer } from '@/components/Footer';

const blueprints = [
  { id: 'BP-WRK', title: 'Workforce Operations Schema', scope: 'Keystone' },
  { id: 'BP-MFG', title: 'Factory Telemetry Message Gateway Spec', scope: 'VEDA' },
  { id: 'BP-OPS', title: 'Operational Dispatch Pipeline Specs', scope: 'Verity' },
  { id: 'BP-TLN', title: 'Identity Vault and Opportunity Mapping Spec', scope: 'Convoke' },
];

import { StudioHeader } from '@/components/StudioHeader';

export default function Blueprints() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] flex flex-col justify-between">
      <StudioHeader />
      <div className="container-studio pt-32 pb-20">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">Specifications</span>
          <h1 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-tight text-white">
            Blueprint Schema Specifications.
          </h1>
        </div>

        <div className="h-px bg-white/[0.08] my-12" />

        <div className="grid gap-6 sm:grid-cols-2">
          {blueprints.map((bp) => (
            <div key={bp.id} className="editorial-card rounded-2xl border border-white/[0.08] p-6 bg-neutral-950">
              <span className="font-mono text-xs text-[#86868b]">{bp.id}</span>
              <h3 className="font-serif text-lg font-bold mt-4 text-white">{bp.title}</h3>
              <p className="text-xs font-mono text-[#86868b] mt-2">Affiliation: {bp.scope}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
