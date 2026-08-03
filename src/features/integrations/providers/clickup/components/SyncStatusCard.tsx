import { CheckSquare, RefreshCw } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Badge } from '@/shared/components/ui/Badge';
import { ClickUpSyncStatusData } from '@/features/integrations/providers/clickup/types';
import {
  formatClickUpDate,
  getClickUpSyncProgress,
  getClickUpSyncBadgeVariant,
} from '@/features/integrations/providers/clickup/utils';

export interface SyncStatusCardProps {
  syncStatus?: ClickUpSyncStatusData | null;
  canManage?: boolean;
  onSyncNow?: () => void;
  isSyncing?: boolean;
}

export function SyncStatusCard({
  syncStatus,
  canManage = true,
  onSyncNow,
  isSyncing = false,
}: SyncStatusCardProps) {
  const status = syncStatus?.status || 'SUCCESS';
  const progress = getClickUpSyncProgress(syncStatus?.syncedTasks, syncStatus?.totalTasks);
  const variant = getClickUpSyncBadgeVariant(status);

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400">
            <CheckSquare className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
              ClickUp Synchronization Status
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Real-time task synchronization metrics and sprint progress tracking.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={variant}>{status}</Badge>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs font-semibold text-gray-700 dark:text-gray-300">
          <span>Task Sync Progress ({progress}%)</span>
          <span>
            {syncStatus?.syncedTasks || 0} / {syncStatus?.totalTasks || 0} tasks
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 rounded-full ${
              isSyncing ? 'bg-purple-600 animate-pulse' : 'bg-purple-600'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Sync Metric Statistics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="phm-card p-3 space-y-1 border border-gray-100 dark:border-gray-800">
          <span className="text-gray-400">Created Tasks</span>
          <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
            +{syncStatus?.createdCount || 0}
          </div>
        </div>

        <div className="phm-card p-3 space-y-1 border border-gray-100 dark:border-gray-800">
          <span className="text-gray-400">Updated Tasks</span>
          <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
            {syncStatus?.updatedCount || 0}
          </div>
        </div>

        <div className="phm-card p-3 space-y-1 border border-gray-100 dark:border-gray-800">
          <span className="text-gray-400">Skipped Tasks</span>
          <div className="text-lg font-bold text-gray-600 dark:text-gray-400">
            {syncStatus?.skippedCount || 0}
          </div>
        </div>

        <div className="phm-card p-3 space-y-1 border border-gray-100 dark:border-gray-800">
          <span className="text-gray-400">Failed Tasks</span>
          <div className="text-lg font-bold text-red-600 dark:text-red-400">
            {syncStatus?.failedCount || 0}
          </div>
        </div>
      </div>

      {/* Footer Meta & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-500">
        <div className="flex items-center gap-4">
          <span>Started: {formatClickUpDate(syncStatus?.startedAt)}</span>
          <span>Completed: {formatClickUpDate(syncStatus?.completedAt)}</span>
        </div>

        {canManage && onSyncNow && (
          <Button
            size="sm"
            isLoading={isSyncing}
            onClick={onSyncNow}
            className="bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20"
            leftIcon={<RefreshCw className={`h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />}
          >
            Sync ClickUp Now
          </Button>
        )}
      </div>
    </div>
  );
}
