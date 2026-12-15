import Link from 'next/link';

import { BrandLogo } from '@/components/brand-logo';
import { Container } from '@/components/container';
import { navigation, siteConfig } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <Container className="grid gap-8 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <BrandLogo variant="full" />
          <p className="mt-3 text-sm text-ink">{siteConfig.location}</p>
        </div>
        <nav className="flex flex-wrap items-start gap-x-5 gap-y-3 self-center text-sm font-medium text-ink" aria-label="Footer">
          {navigation.filter(({ href }) => href !== '/').map(({ href, label }) => (
            <Link key={href} href={href} className="hover:text-green hover:underline">{label}</Link>
          ))}
          <Link href="/privacy" className="hover:text-green hover:underline">Privacy</Link>
          <a href={siteConfig.linkedin} className="hover:text-green hover:underline">LinkedIn</a>
        </nav>
      </Container>
    </footer>
  );
}
