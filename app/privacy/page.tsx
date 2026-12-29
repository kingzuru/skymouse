import Link from 'next/link';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { createPageMetadata } from '@/lib/metadata';
import { contactLinks, siteConfig } from '@/lib/site';

export const metadata = createPageMetadata({ title: 'Website Privacy Notice', description: 'How Skymouse handles information provided through its corporate website.', path: '/privacy' });

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Website Privacy Notice" description={`This notice explains how ${siteConfig.name} handles information through this corporate website.`} compact />
      <Section muted>
        <div className="max-w-3xl space-y-8 text-base leading-7 text-muted">
          <div><h2 className="text-xl font-semibold text-ink">Information You Provide</h2><p className="mt-2">The enquiry form asks for your name, email address, optional organisation, topic and message. It prepares an email draft in your browser and opens your email application; the form itself does not submit the information to a website database. Skymouse receives the information when you send the email.</p></div>
          <div><h2 className="text-xl font-semibold text-ink">How We Use Information</h2><p className="mt-2">We use your enquiry to understand your requirements, respond, arrange a discussion and manage the resulting business relationship. Please do not include passwords, confidential client records or unnecessary sensitive personal information in an initial enquiry.</p></div>
          <div><h2 className="text-xl font-semibold text-ink">Website and Service Providers</h2><p className="mt-2">Hosting and email services may process technical or delivery information needed to operate the website, maintain security and deliver messages. The website does not require an account. Linked product websites operate separately; review their own privacy notices before sharing information there.</p></div>
          <div><h2 className="text-xl font-semibold text-ink">Retention and Your Rights</h2><p className="mt-2">We aim to retain enquiry information only as needed for the purpose of the communication and applicable record-keeping obligations. For requests to access, correct or otherwise exercise applicable rights over your information, contact us. See our <Link href="/data-protection" className="font-semibold text-forest underline">Data Protection</Link> page for further information.</p></div>
          <div><h2 className="text-xl font-semibold text-ink">Privacy Questions</h2><p className="mt-2">Email <a className="text-forest underline" href={contactLinks.email}>{siteConfig.email}</a> with the subject “Privacy Enquiry”.</p></div>
        </div>
      </Section>
    </>
  );
}
