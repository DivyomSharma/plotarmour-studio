import type { Metadata } from 'next';
import Intern from '@/views/Intern';
import { roleTracks } from '@/lib/intern';
import { DEFAULT_SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Intern at PlotArmour Studio | Apply for Active Build Roles',
  description:
    'Apply for PlotArmour Studio internships across AI, design, development, research, and digital systems with real project contribution.',
  alternates: {
    canonical: '/intern',
  },
  openGraph: {
    title: 'Intern at PlotArmour Studio | Apply for Active Build Roles',
    description:
      'Apply for PlotArmour Studio internships across AI, design, development, research, and digital systems with real project contribution.',
    url: '/intern',
    images: ['/intern-banner.png'],
  },
};

export default function Page() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'PlotArmour Studio Internships',
    url: `${DEFAULT_SITE_URL}/intern`,
    description:
      'Apply for PlotArmour Studio internships across AI, web development, design, research, and digital brand work.',
    isPartOf: {
      '@type': 'WebSite',
      name: 'PlotArmour Studio',
      url: DEFAULT_SITE_URL,
    },
    mainEntity: {
      '@type': 'ItemList',
      name: 'Internship Tracks',
      itemListElement: roleTracks.map((role, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: role,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Intern />
    </>
  );
}
