import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/card';
import { ProjectVisual } from '@/components/project-visual';
import type { ProjectEntry } from '@/lib/portfolio';

export function ProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden focus-within:border-forest hover:border-forest/50">
      <div className="border-b border-border"><ProjectVisual project={project} /></div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold text-forest">{project.sector}</p>
          {project.stage && <p className="rounded-md bg-surface-green px-2.5 py-1 text-xs font-semibold text-forest">{project.stage}</p>}
        </div>
        <h3 className="text-xl font-semibold leading-tight text-ink">{project.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p>
        <div className="mt-auto pt-5">
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-2 gap-y-2 border-t border-border pt-3">
            <p className="text-xs font-medium text-muted">{project.deliveryType}</p>
            <Link href={`/projects/${project.slug}`} aria-label={`Read the ${project.title} case study`} className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-forest underline">Read Case Study<ArrowUpRight aria-hidden="true" size={16} className="shrink-0" /></Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
