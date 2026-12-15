import {
  ArrowUpRight,
  Building2,
  ChartNoAxesCombined,
  GraduationCap,
  Landmark,
  ReceiptText,
  ShieldCheck,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Card } from '@/components/card';
import type { ProjectEntry } from '@/lib/portfolio';

const sectorIcons = {
  'Research and higher education': GraduationCap,
  'Property and real estate': Building2,
  'Corporate governance': ShieldCheck,
  'Small business operations': ReceiptText,
  'Local government': Landmark,
  'Public enterprise governance and performance': ChartNoAxesCombined,
};

export function ProjectCard({ project }: { project: ProjectEntry }) {
  const Icon = sectorIcons[project.sector];
  const screenshot = project.screenshot;

  return (
    <Card className="group flex h-full flex-col overflow-hidden focus-within:border-forest hover:border-forest/50">
      {screenshot ? (
        <picture className="block border-b border-border">
          <source
            srcSet={`/images/projects/${screenshot.filename}-480.webp 480w, /images/projects/${screenshot.filename}-${screenshot.width}.webp ${screenshot.width}w`}
            sizes="(min-width: 1280px) 350px, (min-width: 768px) 46vw, calc(100vw - 2rem)"
          />
          <Image
            src={`/images/projects/${screenshot.filename}-${screenshot.width}.webp`}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.width / 2}
            className="block aspect-[2/1] h-auto w-full"
          />
        </picture>
      ) : null}
      <div className="flex min-h-16 items-center gap-3 bg-forest-deep px-5 py-4 text-white sm:px-6">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gold">
          <Icon size={21} aria-hidden="true" />
        </span>
        <p className="text-sm font-medium leading-snug">{project.sector}</p>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {project.stage ? (
          <p className="mb-2 w-fit rounded-md bg-surface-green px-2.5 py-1 text-xs font-semibold text-forest">
            {project.stage}
          </p>
        ) : null}
        <h3 className="text-xl font-semibold leading-tight text-ink">{project.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p>
        <div className="mt-auto pt-5">
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-2 gap-y-2 border-t border-border pt-3">
            <p className="text-xs font-medium text-muted">{project.deliveryType}</p>
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Read the ${project.title} case study`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-forest underline underline-offset-4"
            >
              Read case study
              <ArrowUpRight aria-hidden="true" size={16} className="shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
