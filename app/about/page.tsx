import { BotswanaPhoto } from '@/components/botswana-photo';
import { Card } from '@/components/card';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { createPageMetadata } from '@/lib/metadata';
import { siteConfig } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'About Us',
  description: siteConfig.description,
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Built in Botswana. Thinking beyond borders."
        description={siteConfig.description}
        primaryAction={{ href: '/projects', label: 'See our work' }}
        secondaryAction={{ href: '/opportunities', label: 'Work with us' }}
      >
        <BotswanaPhoto photo="advisoryMeeting" priority />
      </PageHero>
      <Section muted>
        <SectionHeading title="Our history and direction" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-ink">History</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Established in Botswana in 2009, Skymouse has grown from software delivery into building
              and supporting its own products, including Konvox and Kwikslip.
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-ink">How we work</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              We start with the way people work, then design around the systems, data and responsibilities
              they already have. We plan for ownership and support from the start.
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-ink">Vision</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              We want to build technology businesses from Botswana that can serve customers across borders.
              Our next stage combines product development, enterprise services and partnerships.
            </p>
          </Card>
        </div>
      </Section>
      <Section>
        <SectionHeading title="Leadership" description="Phemelo Khetho leads Skymouse’s product and technology direction." />
      </Section>
    </>
  );
}
