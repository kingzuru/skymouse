import { Button } from '@/components/button';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import announcement from '@/content/legacy-website-announcement.json';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'News Archive',
  description: 'Past announcements from the Skymouse website.',
  path: '/blog',
});

export default function NewsArchivePage() {
  return (
    <>
      <PageHero
        title="News Archive"
        description="Past announcements from Skymouse."
        primaryAction={{ href: '/insights', label: 'Explore Insights' }}
      />
      <Section>
        <Button href="/blog/view" variant="secondary">{announcement.title}</Button>
      </Section>
    </>
  );
}
