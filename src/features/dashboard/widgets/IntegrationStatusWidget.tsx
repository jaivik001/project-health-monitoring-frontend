import { Link2, Github, CheckCircle2, AlertCircle, RefreshCcw } from 'lucide-react';
import { WidgetWrapper } from '../components/WidgetWrapper';
import { IntegrationStatusChart } from '../components/charts/IntegrationStatusChart';
import { useIntegrationStatusQuery } from '../hooks/useIntegrationStatusQuery';
import { BaseWidgetProps } from '../types/dashboard.types';
import { Badge } from '@/shared/components/ui/Badge';

export function IntegrationStatusWidget({ className, onRefresh }: BaseWidgetProps) {
  const { data, isLoading, isError, refetch, isRefetching } = useIntegrationStatusQuery();

  const handleRefresh = () => {
    refetch();
    if (onRefresh) onRefresh();
  };

  const formatTimeAgo = (timeStr: string | null) => {
    if (!timeStr) return 'Never';
    try {
      const diffMs = Date.now() - new Date(timeStr).getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      return `${Math.floor(diffHours / 24)}d ago`;
    } catch {
      return timeStr;
    }
  };

  return (
    <WidgetWrapper
      title="Integration Workspace Status"
      subtitle="Connection health & synchronization status for GitHub & ClickUp"
      icon={<Link2 className="h-5 w-5" />}
      isLoading={isLoading}
      isRefreshing={isRefetching}
      isError={isError}
      onRefresh={handleRefresh}
      updatedAt={data?.updatedAt}
      className={className}
    >
      {data && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* GitHub Card */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Github className="h-5 w-5 text-gray-900 dark:text-gray-100" />
                  <span className="font-semibold text-sm text-gray-900 dark:text-gray-100">GitHub</span>
                </div>
                {data.github.connected ? (
                  <Badge variant="success" className="gap-1 text-xs">
                    <CheckCircle2 className="h-3 w-3" />
                    Connected
                  </Badge>
                ) : (
                  <Badge variant="danger" className="gap-1 text-xs">
                    <AlertCircle className="h-3 w-3" />
                    Disconnected
                  </Badge>
                )}
              </div>

              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>Synced Repositories</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{data.github.itemsCount} repos</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>Last Sync</span>
                  <span className="font-medium text-gray-800 dark:text-gray-200">{formatTimeAgo(data.github.lastSyncAt)}</span>
                </div>
              </div>
            </div>

            {/* ClickUp Card */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-5 rounded bg-purple-600 flex items-center justify-center text-[10px] font-bold text-white">
                    CU
                  </div>
                  <span className="font-semibold text-sm text-gray-900 dark:text-gray-100">ClickUp</span>
                </div>
                {data.clickup.connected ? (
                  <Badge variant="success" className="gap-1 text-xs">
                    <CheckCircle2 className="h-3 w-3" />
                    Connected
                  </Badge>
                ) : (
                  <Badge variant="danger" className="gap-1 text-xs">
                    <AlertCircle className="h-3 w-3" />
                    Disconnected
                  </Badge>
                )}
              </div>

              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>Synced Workspaces</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{data.clickup.itemsCount} spaces</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>Last Sync</span>
                  <span className="font-medium text-gray-800 dark:text-gray-200">{formatTimeAgo(data.clickup.lastSyncAt)}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Synced Items Volume
              </span>
              <span className="text-[11px] text-gray-400 flex items-center gap-1">
                <RefreshCcw className="h-3 w-3" />
                Auto Sync Active
              </span>
            </div>
            <IntegrationStatusChart data={data} height={140} />
          </div>
        </div>
      )}
    </WidgetWrapper>
  );
}
