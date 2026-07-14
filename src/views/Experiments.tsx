import { Footer } from '@/components/Footer';

const experiments = [
  { name: 'Project Sentinel', type: 'Robotics Sync Gateway' },
  { name: 'Vera Node', type: 'Applied AI compliance agent' },
  { name: 'PlotPack Layout Engine', type: 'Spatial UI Shaders' },
];

import { StudioHeader } from '@/components/StudioHeader';

export default function Experiments() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] flex flex-col justify-between">
      <StudioHeader />
      <div className="container-studio pt-32 pb-20">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">R&D Sprints</span>
          <h1 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-tight text-white">
            Active Laboratory Experiments.
          </h1>
        </div>

        <div className="h-px bg-white/[0.08] my-12" />

        <div className="grid gap-6 sm:grid-cols-3">
          {experiments.map((exp) => (
            <div key={exp.name} className="editorial-card rounded-2xl border border-white/[0.08] p-6 bg-neutral-950">
              <span className="font-mono text-xs text-[#86868b]">{exp.type}</span>
              <h3 className="font-serif text-lg font-bold mt-4 text-white">{exp.name}</h3>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
