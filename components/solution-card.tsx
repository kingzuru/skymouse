import { ArrowRight, type LucideIcon } from 'lucide-react';
import Link from 'next/link';

import { Card } from '@/components/card';

type SolutionCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  capabilities: readonly string[];
  action: string;
};

export function SolutionCard({ title, description, icon: Icon, capabilities, action }: SolutionCardProps) {
  return (
    <Card className="flex h-full flex-col p-5 focus-within:border-forest hover:border-forest/50 sm:p-6">
      <div className="flex items-center gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-surface-green text-forest">
          <Icon size={22} aria-hidden="true" />
        </span>
        <h3 className="text-xl font-semibold leading-tight text-ink">{title}</h3>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">{description}</p>
      <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink marker:text-green">
        {capabilities.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <div className="mt-auto pt-5">
        <Link
          href="/contact#enquiry"
          className="flex min-h-11 w-full items-center justify-between gap-3 border-t border-border pt-2 text-sm font-semibold text-forest underline underline-offset-4"
        >
          {action}
          <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
        </Link>
      </div>
    </Card>
  );
}
