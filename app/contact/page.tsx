import { Suspense } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone, BriefcaseBusiness } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/card';
import { ContactEnquiryForm } from '@/components/contact-enquiry-form';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { createPageMetadata } from '@/lib/metadata';
import { assessmentEnquiryPath, contactLinks, shhaEnquiryPath, siteConfig } from '@/lib/site';

export const metadata = createPageMetadata({ title: 'Contact', description: 'Contact Skymouse about enterprise systems, AI readiness, Konvox, SHHA Revenue, Kwikslip or managed infrastructure.', path: '/contact' });

const shortcuts = [
  { title: 'Konvox Digital Boards', href: contactLinks.konvoxDemo },
  { title: 'SHHA Revenue Management & Intelligence', href: shhaEnquiryPath },
  { title: 'Kwikslip', href: '/contact?topic=kwikslip#enquiry' },
  { title: 'AI Readiness Assessment', href: assessmentEnquiryPath },
  { title: 'Managed Infrastructure', href: '/contact?topic=mousecloud#enquiry' },
  { title: 'Partnerships', href: '/contact?topic=partnership#enquiry' },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Let's Talk About Your Next Project" description="Whether you are planning a new platform, improving an existing system or exploring a partnership, tell us what you want to achieve." compact />
      <Section muted id="enquiry" className="scroll-mt-28" paddingClassName="py-10 sm:py-14">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] xl:gap-8">
          <Card className="p-5 sm:p-8">
            <h2 className="text-2xl font-semibold sm:text-3xl">Make an Enquiry</h2>
            <p className="mt-2 max-w-2xl leading-7 text-muted">Outline your goal, the current challenge and the outcome you need. We’ll use that information to guide the conversation.</p>
            <Suspense fallback={<p className="mt-5 text-muted">Loading Enquiry Form…</p>}><ContactEnquiryForm /></Suspense>
          </Card>
          <div className="grid gap-5">
            <Card tone="dark" className="p-5 sm:p-8">
              <h2 className="text-2xl font-semibold">Contact Skymouse</h2>
              <address className="mt-5 grid gap-4 text-sm not-italic">
                <div className="flex items-start gap-3"><Mail size={20} className="shrink-0 text-gold" aria-hidden="true" /><div><p className="text-white/80">Email</p><a href={contactLinks.email} className="break-all font-semibold text-white underline">{siteConfig.email}</a></div></div>
                <div className="flex items-start gap-3"><Phone size={20} className="shrink-0 text-gold" aria-hidden="true" /><div><p className="text-white/80">Telephone</p><a href={contactLinks.phone} className="font-semibold text-white underline">{siteConfig.phone}</a></div></div>
                <div className="flex items-start gap-3"><MapPin size={20} className="shrink-0 text-gold" aria-hidden="true" /><div><p className="text-white/80">Location</p><p className="font-semibold">{siteConfig.location}</p></div></div>
                <div className="flex items-center gap-3"><BriefcaseBusiness size={20} className="shrink-0 text-gold" aria-hidden="true" /><a href={siteConfig.linkedin} className="font-semibold text-white underline">Connect on LinkedIn</a></div>
              </address>
            </Card>
            <Card className="p-5 sm:p-8">
              <h2 className="text-xl font-semibold">What Are You Interested In?</h2>
              <ul className="mt-3 divide-y divide-border">{shortcuts.map(({ title, href }) => <li key={href}><Link href={href} className="flex min-h-12 items-center justify-between gap-3 py-3 text-sm font-semibold text-forest hover:underline"><span>{title}</span><ArrowUpRight size={17} className="shrink-0" aria-hidden="true" /></Link></li>)}</ul>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
