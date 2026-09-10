import type { Metadata } from 'next';
import Index from '@/views/Index';
import { DEFAULT_SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function Page() {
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
        'https://chat.whatsapp.com/FvCBlmDJBzoHOs7oimqSCu',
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Index />
    </>
  );
}
