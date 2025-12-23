import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServicesSection';
import { WhyChooseSection } from '@/components/WhyChooseSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { AudienceSection } from '@/components/AudienceSection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <main className="relative">
      {/* Noise overlay for texture */}
      <div className="noise-overlay" />
      
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseSection />
      <PortfolioSection />
      <AudienceSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
