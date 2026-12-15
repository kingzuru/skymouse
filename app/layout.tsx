import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';

import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { TopContactBar } from '@/components/top-contact-bar';
import { organizationSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/site';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.shortName,
    template: '%s | Skymouse',
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: 'website',
    url: siteConfig.url,
    siteName: siteConfig.shortName,
    title: siteConfig.shortName,
    description: siteConfig.description,
    images: [
      {
        url: '/skymouse_logo.png',
        width: 1200,
        height: 630,
        alt: siteConfig.shortName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.shortName,
    description: siteConfig.description,
    images: ['/skymouse_logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/site.webmanifest',
  icons: {
    icon: '/skymouse_logo.svg',
    apple: '/skymouse_logo.svg',
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
        <div className="flex min-h-screen flex-col">
          <a href="#main-content" className="sr-only z-[60] rounded-md bg-white px-4 py-2 text-forest focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
            Skip to content
          </a>
          <TopContactBar />
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-28">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
