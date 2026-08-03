import { ConnectionBadge } from './ConnectionBadge';
import { ProviderStatus } from './ProviderStatus';
import { OrganizationIntegration } from '@/features/integrations/types';
import { formatSyncDate } from '@/features/integrations/utils';
import { Button } from '@/shared/components/ui/Button';
import { RefreshCw, Unplug, GitBranch, ShieldCheck } from 'lucide-react';

export interface SyncStatusCardProps {
  integration?: OrganizationIntegration | null;
  totalRepositories?: number;
  mappedRepositories?: number;
  canManage?: boolean;
  onSyncNow?: () => void;
  onDisconnect?: () => void;
  isSyncing?: boolean;
}

export function SyncStatusCard({
  integration,
  totalRepositories = 0,
  mappedRepositories = 0,
  canManage = true,
  onSyncNow,
  onDisconnect,
  isSyncing = false,
}: SyncStatusCardProps) {
  const isConnected = Boolean(integration && integration.status === 'ACTIVE');

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
              GitHub Integration Status
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Real-time synchronization oversight and VCS connectivity statistics.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <ConnectionBadge status={isConnected ? 'CONNECTED' : 'NOT_CONNECTED'} />
          <ProviderStatus status={integration?.syncStatus || 'IDLE'} />
        </div>
      </div>

      {/* Stats Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="phm-card p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
            <GitBranch className="h-4 w-4 text-brand-500" />
            <span>Total Repositories</span>
          </div>
          <div className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">
            {totalRepositories}
          </div>
        </div>

        <div className="phm-card p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
            <GitBranch className="h-4 w-4 text-emerald-500" />
            <span>Mapped Repositories</span>
          </div>
          <div className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">
            {mappedRepositories}
          </div>
        </div>

        <div className="phm-card p-4 space-y-1">
          <div className="text-gray-500 dark:text-gray-400">Last Sync Time</div>
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100 pt-1">
            {formatSyncDate(integration?.lastSyncAt)}
          </div>
        </div>
      </div>

      {/* Bottom Actions Toolbar */}
      {canManage && (
        <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
          {onDisconnect && isConnected && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onDisconnect}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
              leftIcon={<Unplug className="h-4 w-4" />}
            >
              Disconnect Integration
            </Button>
          )}

          {onSyncNow && (
            <Button
              size="sm"
              isLoading={isSyncing}
              onClick={onSyncNow}
              className="bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white shadow-md shadow-brand-500/20"
              leftIcon={<RefreshCw className={`h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />}
            >
              Sync Now
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
