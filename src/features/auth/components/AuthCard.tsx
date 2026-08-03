import { ReactNode } from 'react';
import { Activity } from 'lucide-react';
import { Card } from '../../../shared/components/ui/Card';

export interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className="w-full max-w-md space-y-6">
      {/* Brand Header */}
      <div className="flex flex-col items-center text-center space-y-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-500/30 dark:bg-brand-500">
          <Activity className="h-7 w-7 animate-pulse-subtle" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Project Health Monitor
        </h1>
        <p className="text-xs font-medium uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Enterprise SaaS Workspace
        </p>
      </div>

      {/* Main Card Container */}
      <Card className="phm-card shadow-xl border-gray-200 dark:border-gray-800 p-8 space-y-6">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{title}</h2>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
          )}
        </div>

        <div>{children}</div>

        {footer && <div className="pt-4 text-center border-t border-gray-100 dark:border-gray-800">{footer}</div>}
      </Card>
    </div>
  );
}
