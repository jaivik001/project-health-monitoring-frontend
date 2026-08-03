import { SyncLogEntry } from '@/features/integrations/types';
import { formatSyncDate } from '@/features/integrations/utils';
import { ProviderStatus } from './ProviderStatus';
import { SkeletonTable } from '@/shared/components/feedback/SkeletonCard';
import { History, Activity } from 'lucide-react';

export interface SyncHistoryTableProps {
  logs: SyncLogEntry[];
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
        <p className="text-xs font-semibold">No Sync History Logs Found</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Activity className="h-4 w-4 text-brand-600 dark:text-brand-400" />
        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">
          Synchronization Activity History
        </h4>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50/80 uppercase font-bold text-gray-500 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-400 tracking-wider">
            <tr>
              <th scope="col" className="py-3 px-4">
                Event Type
              </th>
              <th scope="col" className="py-3 px-4">
                Status
              </th>
              <th scope="col" className="py-3 px-4">
                Items Processed
              </th>
              <th scope="col" className="py-3 px-4">
                Timestamp
              </th>
              <th scope="col" className="py-3 px-4">
                Details / Error
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium text-gray-700 dark:text-gray-300">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors">
                <td className="py-3 px-4 whitespace-nowrap font-bold text-gray-900 dark:text-gray-100">
                  {log.eventType || 'Manual Activity Sync'}
                </td>

                <td className="py-3 px-4 whitespace-nowrap">
                  <ProviderStatus status={log.status} />
                </td>

                <td className="py-3 px-4 whitespace-nowrap">
                  {log.itemsProcessed ?? 0} items
                </td>

                <td className="py-3 px-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                  {formatSyncDate(log.createdAt)}
                </td>

                <td className="py-3 px-4 text-xs text-gray-500 dark:text-gray-400 max-w-xs truncate">
                  {log.errorMessage ? (
                    <span className="text-red-600 dark:text-red-400 font-semibold">
                      {log.errorMessage}
                    </span>
                  ) : (
                    'Sync executed cleanly.'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
