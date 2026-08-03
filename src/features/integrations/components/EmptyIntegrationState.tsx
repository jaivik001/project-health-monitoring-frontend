import { Unplug, GitBranch, History } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';

export interface EmptyIntegrationStateProps {
  type?: 'no_integration' | 'no_repository' | 'no_history';
  onConnect?: () => void;
  canManage?: boolean;
}

export function EmptyIntegrationState({
  type = 'no_integration',
  onConnect,
  canManage = true,
}: EmptyIntegrationStateProps) {
  if (type === 'no_repository') {
    return (
      <div className="phm-card flex flex-col items-center justify-center p-12 text-center space-y-3">
        <GitBranch className="h-10 w-10 text-gray-400 mb-1" />
        <h4 className="text-base font-bold text-gray-900 dark:text-gray-100">
          No Repository Found
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm">
          No external repositories have been mapped to this project workspace yet.
        </p>
      </div>
    );
  }

  if (type === 'no_history') {
    return (
      <div className="phm-card flex flex-col items-center justify-center p-8 text-center space-y-2">
        <History className="h-8 w-8 text-gray-400 mb-1" />
        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">
          No Sync History
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Trigger a manual sync to generate execution audit history logs.
        </p>
      </div>
    );
  }

  return (
    <div className="phm-card flex flex-col items-center justify-center p-12 text-center space-y-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300 shadow-2xs">
        <Unplug className="h-8 w-8" />
      </div>

      <div className="space-y-1.5 max-w-sm">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          No Integration Connected
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Connect your version control or project management provider to monitor health metrics.
        </p>
      </div>

      {canManage && onConnect && (
        <div className="pt-2">
          <Button
            onClick={onConnect}
            className="bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white shadow-md shadow-brand-500/20"
          >
            Connect GitHub Provider
          </Button>
        </div>
      )}
    </div>
  );
}
