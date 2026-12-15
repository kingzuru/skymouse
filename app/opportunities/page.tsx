import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { createPageMetadata } from '@/lib/metadata';
import { contactLinks, siteConfig } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'Opportunities',
  description: 'Explore careers, project-based consulting and business partnerships at Skymouse.',
  path: '/opportunities',
});

export default function OpportunitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Opportunities"
        title="Build the future with us."
        description="Work with a Botswana-owned technology company building products and delivering systems for businesses and institutions."
      />
      <Section muted>
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink">Careers and consulting</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Open roles and project-based consulting opportunities will appear here with their application instructions.
              Follow Skymouse on LinkedIn for announcements.
            </p>
            <div className="mt-5">
              <Button href={siteConfig.linkedin} variant="secondary">Follow Skymouse on LinkedIn</Button>
            </div>
          </Card>
          <div id="partnerships" className="scroll-mt-32">
            <Card className="h-full p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-ink">Business partnerships</h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                If you have a proposal for joint delivery, product distribution or a technology venture,
                tell us what you want to build and what each partner would contribute.
              </p>
              <div className="mt-5">
                <Button href={contactLinks.partnership}>Propose a partnership</Button>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
