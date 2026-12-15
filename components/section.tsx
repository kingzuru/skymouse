import type { ReactNode } from 'react';

import { Container } from '@/components/container';

type SectionProps = {
  children: ReactNode;
  className?: string;
  muted?: boolean;
  tone?: 'light' | 'dark';
  id?: string;
  paddingClassName?: string;
};

export function Section({ children, className = '', muted = false, tone = 'light', id, paddingClassName = 'py-11 sm:py-16 lg:py-20' }: SectionProps) {
  const surface = tone === 'dark' ? 'bg-forest-deep text-white' : muted ? 'bg-muted' : 'bg-white';
  return (
    <section id={id} className={`${surface} ${paddingClassName} ${className}`.trim()}>
      <Container>{children}</Container>
    </section>
  );
}
