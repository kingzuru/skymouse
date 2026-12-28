import { Section } from '@/components/section';
import terms from '@/content/legacy-terms.json';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: terms.title,
  description: 'Terms of use for the Skymouse website.',
  path: '/site/terms-of-service',
});

export default function TermsOfServicePage() {
  return (
    <Section>
      <div className="max-w-3xl space-y-8 text-base leading-7 text-muted">
        <h1 className="text-4xl font-semibold text-ink">{terms.title}</h1>
        <p>{terms.introduction}</p>
        <ol className="list-decimal space-y-8 pl-5">
          {terms.sections.map(({ heading, paragraphs }) => (
            <li key={heading}>
              <h2 className="text-xl font-semibold text-ink">{heading}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph} className="mt-3">{paragraph}</p>)}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
