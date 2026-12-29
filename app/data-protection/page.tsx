import Link from 'next/link';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { createPageMetadata } from '@/lib/metadata';
import { contactLinks, siteConfig } from '@/lib/site';

export const metadata = createPageMetadata({ title: 'Data Protection', description: 'Skymouse’s approach to responsible personal data handling and data protection requests.', path: '/data-protection' });

export default function DataProtectionPage() {
  return (
    <>
      <PageHero title="Data Protection" description="Responsible data handling is part of building and operating dependable digital systems." compact />
      <Section muted>
        <div className="max-w-3xl space-y-8 text-base leading-7 text-muted">
          <div><h2 className="text-xl font-semibold text-ink">Our Approach</h2><p className="mt-2">Skymouse aims to handle personal information lawfully, fairly and transparently, limit collection to what is necessary, protect information against unauthorised access, and retain it only for appropriate purposes. Botswana’s <a href="https://elaws.gov.bw/PDF/Bulletin/2024Actpdf/018.pdf" className="font-semibold text-forest underline">Data Protection Act, 2024</a> provides the applicable statutory framework.</p></div>
          <div><h2 className="text-xl font-semibold text-ink">Website and Enterprise Systems</h2><p className="mt-2">This page concerns the Skymouse corporate site. The roles and responsibilities for data processed in individual products and client systems depend on the particular engagement and its applicable agreements. Refer to the relevant product notice or ask us for clarification.</p></div>
          <div><h2 className="text-xl font-semibold text-ink">Data Subject Requests</h2><p className="mt-2">Subject to applicable law, you may have rights concerning your personal data, including access, correction, erasure, restriction or objection. Contact us to make a request. We may need to verify your identity before responding. You may also have the right to raise a concern with Botswana’s Information and Data Protection Commission.</p></div>
          <div><h2 className="text-xl font-semibold text-ink">Report a Concern</h2><p className="mt-2">Email <a href={contactLinks.email} className="font-semibold text-forest underline">{siteConfig.email}</a> with “Data Protection” in the subject line. Avoid sending sensitive documents or credentials until an appropriate method is agreed. Read our <Link href="/privacy" className="font-semibold text-forest underline">Website Privacy Notice</Link> for details of the enquiry process.</p></div>
        </div>
      </Section>
    </>
  );
}
