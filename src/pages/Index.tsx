import { HeroSection } from '@/components/HeroSection';
import { BrandLabSection } from '@/components/BrandLabSection';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServicesSection';
import { ExperimentsSection } from '@/components/ExperimentsSection';
import { WhyChooseSection } from '@/components/WhyChooseSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { PhilosophySection } from '@/components/PhilosophySection';
import { TeamPreviewSection } from '@/components/TeamPreviewSection';
// import { TestimonialsSection } from '@/components/TestimonialsSection';
// import { ClientsSection } from '@/components/ClientsSection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <main className="relative bg-background">
      {/* Noise overlay for texture - persistent across all sections */}
      <div className="noise-overlay" />

      {/* Scanline effect - very subtle */}
      <div className="scanline-overlay" />

      <HeroSection />
      <BrandLabSection />
      <AboutSection />
      <ServicesSection />
      <ExperimentsSection />
      <WhyChooseSection />
      <PortfolioSection />
      <PhilosophySection />
      {/* <ClientsSection /> */}
      {/* <TestimonialsSection /> */}
      <TeamPreviewSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
