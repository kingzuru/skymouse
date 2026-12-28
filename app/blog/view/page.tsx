import Link from 'next/link';

import { Section } from '@/components/section';
import announcement from '@/content/legacy-website-announcement.json';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: announcement.title,
  description: 'An archived announcement from the previous Skymouse website.',
  path: '/blog/view',
});

export default function ArchivedAnnouncementPage() {
  return (
    <Section>
      <article className="max-w-3xl space-y-5 text-base leading-7 text-muted">
        <Link href="/blog" className="font-semibold text-forest underline">News Archive</Link>
        <h1 className="text-4xl font-semibold text-ink">{announcement.title}</h1>
        <h2 className="text-xl font-semibold text-ink">{announcement.subtitle}</h2>
        {announcement.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </article>
    </Section>
  );
}
