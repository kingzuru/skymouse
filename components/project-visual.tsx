import Image from 'next/image';
import { ArrowRight, ChartNoAxesCombined, Database, FileCheck2 } from 'lucide-react';
import type { ProjectEntry } from '@/lib/portfolio';

export function ProjectVisual({ project, detail = false }: { project: ProjectEntry; detail?: boolean }) {
  const { screenshot, workflow } = project;
  if (screenshot) {
    return (
      <picture className="block">
        <source srcSet={`/images/projects/${screenshot.filename}-480.webp 480w, /images/projects/${screenshot.filename}-${screenshot.width}.webp ${screenshot.width}w`} sizes={detail ? '(min-width: 1024px) 44vw, 100vw' : '(min-width:1280px) 31vw, (min-width:768px) 46vw, calc(100vw - 2rem)'} />
        <Image src={`/images/projects/${screenshot.filename}-${screenshot.width}.webp`} alt={screenshot.alt} width={screenshot.width} height={screenshot.width / 2} className="block aspect-[2/1] h-auto w-full" />
      </picture>
    );
  }
  if (!workflow) return null;
  const icons = [Database, FileCheck2, ChartNoAxesCombined];
  return (
    <figure className="flex aspect-[2/1] min-h-40 flex-col justify-center gap-4 bg-surface-green p-4 sm:p-5">
      <figcaption className="text-xs font-semibold text-forest">{workflow.caption} <span className="font-normal text-muted">· Illustrative Preview</span></figcaption>
      <div className="flex items-center gap-1.5">
        {workflow.steps.map((step, index) => {
          const Icon = icons[index];
          return <div key={step} className="contents">{index > 0 && <ArrowRight size={13} className="shrink-0 text-forest" aria-hidden="true" />}<div className="flex min-h-24 min-w-0 flex-1 flex-col items-center justify-center gap-2 rounded-lg border border-border bg-white px-1 py-3 text-center text-[11px] font-semibold leading-tight text-ink sm:px-2 sm:text-xs"><Icon size={20} className="text-forest" aria-hidden="true" />{step}</div></div>;
        })}
      </div>
    </figure>
  );
}
