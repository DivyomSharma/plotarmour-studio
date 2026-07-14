import { Footer } from '@/components/Footer';

const channels = [
  { label: 'General Info', email: 'hello@theplotarmour.xyz' },
  { label: 'Venture & Partnering', email: 'partnerships@theplotarmour.xyz' },
  { label: 'Talent & Sprints', email: 'careers@theplotarmour.xyz' },
];

import { StudioHeader } from '@/components/StudioHeader';

export default function Contact() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] flex flex-col justify-between">
      <StudioHeader />
      <div className="container-studio pt-32 pb-20">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">Channels</span>
          <h1 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-tight text-white">
            Connect with the lab.
          </h1>
        </div>

        <div className="h-px bg-white/[0.08] my-12" />

        <div className="space-y-4">
          {channels.map((c) => (
            <div key={c.label} className="editorial-card rounded-2xl border border-white/[0.08] p-6 bg-neutral-950 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <span className="font-serif text-xl font-bold text-white">{c.label}</span>
              <a href={`mailto:${c.email}`} className="font-mono text-xs text-[#86868b] hover:text-white transition-colors">
                {c.email} →
              </a>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
