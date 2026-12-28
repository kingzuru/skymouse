import { Suspense } from 'react';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ContactEnquiryForm } from '@/components/contact-enquiry-form';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { createPageMetadata } from '@/lib/metadata';
import { contactLinks, siteConfig } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'Contact',
  description: 'Contact Skymouse about AI readiness, technology projects, Konvox, Kwikslip or managed infrastructure.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to Skymouse"
        description="Tell us what you want to improve, who the system is for and what a successful outcome would look like."
        primaryAction={{ href: '#enquiry', label: 'Make an enquiry' }}
        secondaryAction={{ href: contactLinks.konvoxDemo, label: 'Book a Konvox Demo' }}
        compact
      />
      <Section muted id="enquiry" className="scroll-mt-28">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <Card className="p-5 sm:p-8">
            <h2 className="text-2xl font-semibold">Enquiry Form</h2>
            <Suspense fallback={null}>
              <ContactEnquiryForm />
            </Suspense>
          </Card>
          <div className="grid content-start gap-5">
            <Card className="p-5 sm:p-7">
              <h2 className="text-xl font-semibold">Contact Details</h2>
              <address className="mt-4 space-y-2 text-sm not-italic">
                <p>{siteConfig.location}</p>
                <p><a className="text-forest underline" href={contactLinks.email}>{siteConfig.email}</a></p>
                <p><a className="text-forest underline" href={contactLinks.phone}>{siteConfig.phone}</a></p>
              </address>
            </Card>
            <Card className="p-5 sm:p-7">
              <h2 className="text-xl font-semibold">Product Enquiries</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button href={contactLinks.konvoxEnquiry} variant="secondary">Email about a Konvox demo</Button>
                <Button href={contactLinks.kwikslipEnquiry} variant="secondary">Ask about Kwikslip</Button>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
