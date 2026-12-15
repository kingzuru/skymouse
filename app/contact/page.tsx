import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { createPageMetadata } from '@/lib/metadata';
import { contactLinks, siteConfig } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'Contact',
  description: 'Contact Skymouse about a project, book a Konvox demo or enquire about Kwikslip.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to Skymouse"
        description="Tell us what you want to improve, who the system is for and what a successful outcome would look like."
        primaryAction={{ href: contactLinks.businessEnquiry, label: 'Email a business enquiry' }}
        secondaryAction={{ href: contactLinks.konvoxDemo, label: 'Book a Konvox Demo' }}
      />
      <Section muted>
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink">Business enquiries</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              For enterprise software, digital transformation, business intelligence or technology consulting.
            </p>
            <address className="mt-5 space-y-2 text-sm not-italic">
              <p>{siteConfig.location}</p>
              <p><a className="text-green underline" href={contactLinks.email}>{siteConfig.email}</a></p>
              <p><a className="text-green underline" href={contactLinks.phone}>+267 7223 3189</a></p>
            </address>
          </Card>
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink">Product enquiries</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Use the Konvox booking page to request a demo, or email us with a product question.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href={contactLinks.konvoxEnquiry} variant="secondary">Email about a Konvox demo</Button>
              <Button href={contactLinks.kwikslipEnquiry} variant="secondary">Ask about Kwikslip</Button>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
