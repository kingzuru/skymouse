import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { CTASection } from '@/components/cta-section';
import { ProjectVisual } from '@/components/project-visual';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { createPageMetadata } from '@/lib/metadata';
import { getProjectBySlug, projects } from '@/lib/portfolio';
import { projectSchema } from '@/lib/schema';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return createPageMetadata({
      title: 'Project',
      description: 'Project detail page.',
      path: `/projects/${slug}`,
    });
  }

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isShha = project.slug === 'municipal-revenue-and-billing-support';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema(project)) }}
      />
      <PageHero
        eyebrow={project.sector}
        title={project.title}
        description={project.summary}
        primaryAction={isShha ? { href: '/products/shha-revenue', label: 'Explore SHHA Revenue' } : { href: '/contact', label: 'Discuss a Similar System' }}
        secondaryAction={{ href: '/projects', label: 'Back to Projects' }}
      >
        <div className="overflow-hidden rounded-2xl border border-border shadow-soft"><ProjectVisual project={project} detail /></div>
      </PageHero>

      <Section>
        <SectionHeading
          eyebrow="Project Summary"
          title="Problem, Intervention and Outcome"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green">Intervention</p>
            <p className="mt-3 text-sm leading-7 text-muted">{project.intervention}</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green">Delivery Type</p>
            <p className="mt-3 text-sm leading-7 text-muted">{project.deliveryType}</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green">{project.outcomeLabel ?? 'Outcome'}</p>
            <p className="mt-3 text-sm leading-7 text-muted">{project.outcome}</p>
          </Card>
        </div>
      </Section>

      <Section muted>
        <SectionHeading
          eyebrow="Skymouse Contribution"
          title="Skymouse’s Role"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.72fr)]">
          <Card className="p-6">
            <ul className="space-y-3 text-sm leading-6 text-muted">
              {project.contribution.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green">Sector</p>
            <p className="mt-3 text-sm leading-7 text-muted">{project.sector}</p>
          </Card>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/contact" variant="primary">
            Discuss a Similar Engagement
          </Button>
          <Button href="/projects" variant="secondary">
            View All Projects
          </Button>
        </div>
      </Section>

      <CTASection
        eyebrow="Next Step"
        title="Discuss a Similar Project"
        description="Skymouse can help determine what should be configured, integrated, built or left alone."
        primaryAction={{ href: '/contact', label: 'Start a Conversation' }}
        secondaryAction={{ href: '/solutions', label: 'Review Solutions' }}
      />
    </>
  );
}
