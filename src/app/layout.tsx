import type { Metadata } from 'next';
import { QueryClientProvider } from '@/components/QueryClientProvider';
import { CustomCursor } from '@/components/CustomCursor';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { DEFAULT_SITE_URL } from '@/lib/site';
import '@/index.css';

export const metadata: Metadata = {
  metadataBase: new URL(DEFAULT_SITE_URL),
  title: {
    default: 'PlotArmour Studio | Build Brands, Products, and Games',
    template: '%s | PlotArmour Studio',
  },
  description:
    'PlotArmour Studio is the execution layer of PlotArmour, where brands, products, games, and systems are designed, built, and shipped.',
  authors: [{ name: 'PlotArmour Studio' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'PlotArmour Studio | Build Brands, Products, and Games',
    description:
      'The execution layer of PlotArmour, focused on building brands, products, games, and systems from idea to release.',
    url: '/',
    siteName: 'PlotArmour Studio',
    type: 'website',
    images: ['/banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@PlotArmour',
    title: 'PlotArmour Studio | Build Brands, Products, and Games',
    description: 'A focused build environment for products, brands, games, and systems.',
    images: ['/banner.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <QueryClientProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <SmoothScroll />
            {children}
            <CustomCursor />
          </TooltipProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
