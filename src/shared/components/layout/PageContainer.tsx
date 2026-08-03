import { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface PageContainerProps {
  children: ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export function PageContainer({
  children,
  className,
  maxWidth = 'full',
}: PageContainerProps) {
  const widthClasses = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-7xl',
    xl: 'max-w-(--breakpoint-2xl)',
    full: 'max-w-full',
  };

  return (
    <div
      className={cn(
        'mx-auto w-full space-y-6 animate-in fade-in duration-200',
        widthClasses[maxWidth],
        className
      )}
    >
      {children}
    </div>
  );
}
