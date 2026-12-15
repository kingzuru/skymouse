import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { createPageMetadata } from '@/lib/metadata';
import { contactLinks, siteConfig } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'Website Privacy',
  description: 'How to contact Skymouse about privacy and website enquiries.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Website Privacy"
        description="This notice covers enquiries made through the Skymouse corporate website."
      />
      <Section muted>
        <div className="max-w-2xl space-y-6 text-base leading-7 text-muted">
          <div>
            <h2 className="text-xl font-semibold text-ink">Email enquiries</h2>
            <p className="mt-2">
              The corporate site opens your email app when you choose to email Skymouse. We use the
              information you send to respond to your enquiry and follow up on your request.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink">Product websites</h2>
            <p className="mt-2">
              Konvox, Kwikslip and other linked websites operate separately. Review their notices
              before submitting information on those sites.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink">Privacy questions</h2>
            <p className="mt-2">
              Contact <a className="text-green underline" href={contactLinks.email}>{siteConfig.email}</a>.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
