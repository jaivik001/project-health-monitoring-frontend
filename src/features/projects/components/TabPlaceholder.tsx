import { Construction } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';

export interface TabPlaceholderProps {
  tabName: string;
  description?: string;
}

export function TabPlaceholder({
  tabName,
  description = 'This workspace tab module is currently scheduled for upcoming implementation.',
}: TabPlaceholderProps) {
  return (
    <div className="phm-card flex flex-col items-center justify-center p-12 text-center space-y-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400 border border-brand-200 dark:border-brand-800 shadow-sm">
        <Construction className="h-8 w-8" />
      </div>

      <div className="space-y-1.5 max-w-md">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          {tabName} Module Placeholder
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {description}
        </p>
      </div>

      <div className="pt-2">
        <Button variant="outline" size="sm" disabled>
          Module In Development
        </Button>
      </div>
    </div>
  );
}
