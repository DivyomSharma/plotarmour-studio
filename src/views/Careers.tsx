import { StudioHeader } from '@/components/StudioHeader';
import { Footer } from '@/components/Footer';

export default function Careers() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] flex flex-col justify-between">
      <StudioHeader />
      <div className="container-studio pt-32 pb-20">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#86868b]">Builders Needed</span>
          <h1 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-tight text-white">
            Join the lab.
          </h1>
          <p className="font-serif text-xl md:text-2xl italic leading-relaxed text-[#86868b] max-w-2xl">
            We seek system developers, product designers, and operational researchers who want ownership.
          </p>
        </div>

        <div className="h-px bg-white/[0.08] my-12" />

        <div className="p-8 border border-white/[0.08] rounded-xl bg-neutral-950 text-center space-y-4">
          <p className="text-sm text-[#86868b] max-w-lg mx-auto leading-relaxed">
            All career applications and internships are managed directly. Send your portfolio and verified contributions to our group inbox.
          </p>
          <a href="mailto:careers@theplotarmour.xyz" className="studio-button studio-button-primary mt-4 inline-flex">
            Apply to PlotArmour
          </a>
        </div>
      </div>
      <Footer />
    </main>
  );
}
