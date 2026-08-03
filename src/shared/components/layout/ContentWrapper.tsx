import { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface ContentWrapperProps {
  children: ReactNode;
  className?: string;
}

export function ContentWrapper({ children, className }: ContentWrapperProps) {
  return (
    <div
      className={cn(
        'flex-1 p-4 sm:p-6 lg:p-8 animate-in fade-in duration-150',
        className
      )}
    >
      {children}
    </div>
  );
}
