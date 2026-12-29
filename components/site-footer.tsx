import Link from 'next/link';
import { BriefcaseBusiness, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { Container } from '@/components/container';
import { advisoryPath, contactLinks, infrastructurePath, siteConfig } from '@/lib/site';

const footerLink = 'inline-flex min-h-9 items-center hover:text-forest hover:underline focus-visible:underline';
const groups = [
  { title: 'Company', items: [['About Us', '/about'], ['Our Work', '/projects'], ['Insights', '/insights'], ['Opportunities', '/opportunities'], ['Contact', '/contact']] },
  { title: 'Products & Services', items: [['Konvox Digital Boards', '/products/konvox'], ['SHHA Revenue Management & Intelligence', '/products/shha-revenue'], ['Kwikslip', '/products/kwikslip'], ['AI & Digital Transformation Advisory', advisoryPath], ['Managed Infrastructure', infrastructurePath], ['All Services', '/solutions']] },
  { title: 'Legal & Privacy', items: [['Privacy Notice', '/privacy'], ['Data Protection', '/data-protection'], ['Website Terms of Service', '/site/terms-of-service']] },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <Container className="py-12">
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.7fr)_minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div id="contact" className="scroll-mt-28">
            <BrandLogo variant="full" />
            <p className="mt-4 text-sm font-semibold">{siteConfig.name}</p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-muted">{siteConfig.footerStatement}</p>
            <address className="mt-4 space-y-1 text-sm not-italic text-muted">
              <p className="flex items-center gap-2"><MapPin size={16} className="shrink-0 text-forest" aria-hidden="true" />{siteConfig.location}</p>
              <p><a href={contactLinks.email} className={footerLink + ' gap-2 break-all'}><Mail size={16} className="shrink-0 text-forest" aria-hidden="true" />{siteConfig.email}</a></p>
              <p><a href={contactLinks.phone} className={footerLink + ' gap-2'}><Phone size={16} className="shrink-0 text-forest" aria-hidden="true" />{siteConfig.phone}</a></p>
              <p><a href={siteConfig.linkedin} className={footerLink + ' gap-2'}><BriefcaseBusiness size={16} className="shrink-0 text-forest" aria-hidden="true" />LinkedIn</a></p>
            </address>
          </div>
          {groups.map(group => <nav key={group.title} aria-label={group.title}><h2 className="text-base font-semibold text-ink">{group.title}</h2><ul className="mt-3 grid gap-0.5 text-sm leading-5 text-muted">{group.items.map(([label, href]) => <li key={href}><Link href={href} className={footerLink}>{label}</Link></li>)}</ul></nav>)}
        </div>
      </Container>
      <div className="bg-forest-deep text-white">
        <Container className="flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© 2009–{new Date().getFullYear()} {siteConfig.name}. All Rights Reserved.</p>
          <p className="text-white/90">Digital Systems. Real Impact.</p>
        </Container>
      </div>
    </footer>
  );
}
