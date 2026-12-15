import type { ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
};

export function Card({ children, className = '', tone = 'light' }: CardProps) {
  const surface = tone === 'dark' ? 'bg-forest-deep text-white' : 'bg-white';
  return (
    <div className={`rounded-2xl border border-border shadow-soft ${surface} ${className}`.trim()}>
      {children}
    </div>
  );
}
