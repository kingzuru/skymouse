import { PageHero } from '@/components/page-hero';
import { ProjectCard } from '@/components/project-card';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { createPageMetadata } from '@/lib/metadata';
import { projects } from '@/lib/portfolio';

export const metadata = createPageMetadata({
  title: 'Our Work',
  description: 'Selected Skymouse work across governance, council revenue, research, property and enterprise platforms.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Selected Case Studies"
        description="See how Skymouse builds and supports software for governance, council revenue, research, property and enterprise operations."
        compact
        primaryAction={{ href: '/contact', label: 'Discuss a Project' }}
      />
      <Section muted>
        <SectionHeading title="Project Portfolio" />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </Section>
    </>
  );
}
