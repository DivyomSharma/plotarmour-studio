import type { Metadata } from 'next';
import Team from '@/views/Team';
import { DEFAULT_SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'PlotArmour Studio Team | Builders Behind the Work',
  description:
    'Meet the PlotArmour Studio team across leadership, design, engineering, operations, and product execution.',
  alternates: {
    canonical: '/team',
  },
  openGraph: {
    title: 'PlotArmour Studio Team | Builders Behind the Work',
    description:
      'Meet the leadership and active operators behind PlotArmour Studio across product, design, engineering, operations, and brand execution.',
    url: '/team',
    images: ['/banner.png'],
  },
};

export default function Page() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'PlotArmour Studio Team',
    url: `${DEFAULT_SITE_URL}/team`,
    description:
      'Meet the leadership and active operators behind PlotArmour Studio across product, design, engineering, operations, and brand execution.',
    isPartOf: {
      '@type': 'WebSite',
      name: 'PlotArmour Studio',
      url: DEFAULT_SITE_URL,
    },
    about: {
      '@type': 'Organization',
      name: 'PlotArmour Studio',
      url: DEFAULT_SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Team />
    </>
  );
}
