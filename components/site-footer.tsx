import Link from 'next/link';

import { BrandLogo } from '@/components/brand-logo';
import { Container } from '@/components/container';
import { advisoryPath, assessmentEnquiryPath, contactLinks, infrastructurePath, navigation, siteConfig } from '@/lib/site';

const footerLink = 'w-fit hover:text-forest hover:underline';

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)_minmax(0,1fr)]">
          <div id="contact" className="scroll-mt-28">
            <BrandLogo variant="full" />
            <p className="mt-3 text-sm font-semibold">{siteConfig.name}</p>
            <address className="mt-2 grid gap-2 text-sm not-italic text-muted">
              <span>{siteConfig.location}</span>
              <a href={contactLinks.email} className={footerLink}>{siteConfig.email}</a>
              <a href={contactLinks.phone} className={footerLink}>{siteConfig.phone}</a>
            </address>
          </div>
          <nav className="grid content-start gap-3" aria-label="Explore Skymouse">
            <h2 className="text-sm font-semibold">Explore</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted">
              {navigation.filter(({ href }) => href !== '/').map(({ href, label }) => (
                <li key={href}><Link href={href} className={footerLink}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav className="grid content-start gap-3" aria-label="Specialist offerings">
            <h2 className="text-sm font-semibold">Specialist Offerings</h2>
            <ul className="grid gap-2 text-sm text-muted">
              <li><Link href={advisoryPath} className={footerLink}>AI &amp; Digital Transformation Advisory</Link></li>
              <li><Link href={assessmentEnquiryPath} className={footerLink}>Enquire about the assessment</Link></li>
              <li><Link href="/products/konvox" className={footerLink}>Konvox Digital Boards</Link></li>
              <li><Link href="/products/kwikslip" className={footerLink}>Kwikslip</Link></li>
              <li><Link href={infrastructurePath} className={footerLink}>MouseCloud &amp; MouseWatch</Link></li>
            </ul>
          </nav>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4 text-sm text-muted">
          <Link href="/privacy" className={footerLink}>Privacy</Link>
          <Link href="/site/terms-of-service" className={footerLink}>Terms of Service</Link>
          <a href={siteConfig.linkedin} className={footerLink}>LinkedIn</a>
        </div>
      </Container>
    </footer>
  );
}
