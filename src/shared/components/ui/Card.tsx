import { HTMLAttributes, forwardRef, ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  header?: ReactNode;
  footer?: ReactNode;
  noPadding?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, header, footer, noPadding = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 transition-colors',
          className
        )}
        {...props}
      >
        {header && (
          <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-800">
            {header}
          </div>
        )}
        <div className={cn(!noPadding && 'p-6')}>{children}</div>
        {footer && (
          <div className="border-t border-gray-200 px-6 py-4 dark:border-gray-800">
            {footer}
          </div>
        )}
      </div>
    );
  }
);

Card.displayName = 'Card';
