import Link from 'next/link';

import { Card } from '@/components/card';
import type { ProjectEntry } from '@/lib/portfolio';

export function ProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <Card className="flex h-full flex-col p-6">
      <p className="text-sm font-semibold text-green">{project.sector}</p>
      <h3 className="mt-3 text-lg font-semibold text-ink">{project.title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Read the ${project.title} case study`}
        className="mt-auto self-start pt-5 text-sm font-semibold text-green underline underline-offset-4"
      >
        Read case study
      </Link>
    </Card>
  );
}
