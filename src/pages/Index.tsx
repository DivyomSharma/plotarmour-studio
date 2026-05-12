import { StudioHomepage } from '@/components/StudioHomepage';
import { Seo } from '@/components/Seo';
import { DEFAULT_SITE_URL } from '@/lib/site';

const Index = () => {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'PlotArmour Studio',
      url: DEFAULT_SITE_URL,
      logo: `${DEFAULT_SITE_URL}/banner.png`,
      description:
        'PlotArmour Studio is the execution layer of PlotArmour, where brands, products, games, and systems are built and shipped.',
      sameAs: [
        'https://theplotarmour.xyz',
        'https://merch.theplotarmour.xyz',
        'https://store.theplotarmour.xyz',
        'https://www.instagram.com/plotarmourstudio',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'PlotArmour Studio',
      url: DEFAULT_SITE_URL,
      description:
        'A focused execution environment where real products, brands, games, and systems get built.',
    },
  ];

  return (
    <main className="relative bg-background">
      <Seo
        title="PlotArmour Studio | Build Brands, Products, and Games"
        description="PlotArmour Studio is the execution layer of PlotArmour, where brands, products, games, and systems are designed, built, and shipped."
        path="/"
        image="/banner.png"
        schema={schema}
      />
      <StudioHomepage />
    </main>
  );
};

export default Index;
