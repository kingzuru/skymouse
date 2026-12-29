import type { ReactNode } from 'react';

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8 xl:px-10 ${className}`.trim()}>
      {children}
    </div>
  );
}
