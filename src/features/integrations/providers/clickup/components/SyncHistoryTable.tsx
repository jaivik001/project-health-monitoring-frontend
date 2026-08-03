import { ClickUpSyncHistoryEntry } from '@/features/integrations/providers/clickup/types';
import {
  formatClickUpDate,
  formatClickUpDuration,
  getClickUpSyncBadgeVariant,
} from '@/features/integrations/providers/clickup/utils';
import { Badge } from '@/shared/components/ui/Badge';
import { SkeletonTable } from '@/shared/components/feedback/SkeletonCard';
import { History, Activity } from 'lucide-react';

export interface SyncHistoryTableProps {
  logs: ClickUpSyncHistoryEntry[];
  isLoading?: boolean;
}

export function SyncHistoryTable({ logs, isLoading = false }: SyncHistoryTableProps) {
  if (isLoading) {
    return <SkeletonTable rows={4} />;
  }

  if (!logs || logs.length === 0) {
    return (
      <div className="phm-card p-8 text-center text-gray-500 space-y-2">
        <History className="mx-auto h-8 w-8 text-gray-400" />
        <p className="text-xs font-semibold">No ClickUp Sync Logs Found</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Activity className="h-4 w-4 text-purple-600 dark:text-purple-400" />
        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">
          ClickUp Synchronization Audit Log
        </h4>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50/80 uppercase font-bold text-gray-500 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-400 tracking-wider">
            <tr>
              <th scope="col" className="py-3 px-4">
                Started At
              </th>
              <th scope="col" className="py-3 px-4">
                Completed At
              </th>
              <th scope="col" className="py-3 px-4">
                Duration
              </th>
              <th scope="col" className="py-3 px-4">
                Status
              </th>
              <th scope="col" className="py-3 px-4">
                Task Breakdown (Created / Updated / Skipped / Failed)
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium text-gray-700 dark:text-gray-300">
            {logs.map((log) => {
              const variant = getClickUpSyncBadgeVariant(log.status);

              return (
                <tr key={log.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors">
                  <td className="py-3 px-4 whitespace-nowrap text-gray-900 dark:text-gray-100 font-semibold">
                    {formatClickUpDate(log.startedAt)}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                    {formatClickUpDate(log.completedAt)}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap font-mono text-xs text-gray-600 dark:text-gray-400">
                    {formatClickUpDuration(log.durationSeconds)}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <Badge variant={variant}>{log.status}</Badge>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-emerald-600 font-bold">+{log.created}</span>
                      <span className="text-gray-300">/</span>
                      <span className="text-blue-600 font-bold">{log.updated}</span>
                      <span className="text-gray-300">/</span>
                      <span className="text-gray-500">{log.skipped}</span>
                      <span className="text-gray-300">/</span>
                      <span className="text-red-600 font-bold">{log.failed}</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
