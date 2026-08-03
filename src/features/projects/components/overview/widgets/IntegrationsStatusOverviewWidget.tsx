import { Github, CheckCircle2, AlertCircle } from 'lucide-react';
import { OverviewWidgetWrapper } from '../OverviewWidgetWrapper';
import { ProjectIntegrationStatusData } from '../../../types/overview.types';
import { Badge } from '@/shared/components/ui/Badge';

export interface IntegrationsStatusOverviewWidgetProps {
  data?: ProjectIntegrationStatusData;
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
}

export function IntegrationsStatusOverviewWidget({
  data,
  isLoading,
  isError,
  onRefresh,
}: IntegrationsStatusOverviewWidgetProps) {
  const github = data?.github;
  const clickup = data?.clickup;

  const isGithubConnected = Boolean(github?.connected);
  const isClickupConnected = Boolean(clickup?.connected);

  return (
    <OverviewWidgetWrapper
      title="Integration Services"
      subtitle="GitHub & ClickUp synchronization status"
      icon={<Github className="h-5 w-5" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={!data || (!github && !clickup)}
      emptyTitle="No integration status"
      emptyDescription="GitHub and ClickUp integration statuses will appear here."
      onRefresh={onRefresh}
      updatedAt={data?.updatedAt}
    >
      {data && (
        <div className="space-y-3">
          {/* GitHub Status */}
          <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Github className="h-4 w-4 text-gray-900 dark:text-gray-100" />
                <span className="font-semibold text-xs text-gray-900 dark:text-gray-100">GitHub Service</span>
              </div>
              {isGithubConnected ? (
                <Badge variant="success" size="sm" className="gap-1 text-[10px]">
                  <CheckCircle2 className="h-3 w-3" />
                  Connected
                </Badge>
              ) : (
                <Badge variant="danger" size="sm" className="gap-1 text-[10px]">
                  <AlertCircle className="h-3 w-3" />
                  Disconnected
                </Badge>
              )}
            </div>
            {isGithubConnected && (
              <div className="text-[11px] text-gray-500 space-y-0.5 pt-1 border-t border-gray-100 dark:border-gray-800">
                <div className="flex justify-between">
                  <span>Mapped Repo:</span>
                  <span className="font-mono font-semibold text-gray-800 dark:text-gray-200 truncate max-w-[160px]">
                    {github?.repoName || 'phm/app'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Open PRs:</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{github?.openPullRequestsCount ?? 0}</span>
                </div>
              </div>
            )}
          </div>

          {/* ClickUp Status */}
          <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded bg-purple-600 text-white text-[8px] font-bold flex items-center justify-center">
                  CU
                </div>
                <span className="font-semibold text-xs text-gray-900 dark:text-gray-100">ClickUp Workspace</span>
              </div>
              {isClickupConnected ? (
                <Badge variant="success" size="sm" className="gap-1 text-[10px]">
                  <CheckCircle2 className="h-3 w-3" />
                  Connected
                </Badge>
              ) : (
                <Badge variant="danger" size="sm" className="gap-1 text-[10px]">
                  <AlertCircle className="h-3 w-3" />
                  Disconnected
                </Badge>
              )}
            </div>
            {isClickupConnected && (
              <div className="text-[11px] text-gray-500 space-y-0.5 pt-1 border-t border-gray-100 dark:border-gray-800">
                <div className="flex justify-between">
                  <span>Workspace:</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{clickup?.workspaceName || 'Engineering'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Synced Tasks:</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{clickup?.syncedTasksCount ?? 0}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </OverviewWidgetWrapper>
  );
}
