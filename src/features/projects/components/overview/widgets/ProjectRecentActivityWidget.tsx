import { Activity, Github, AlertTriangle, MessageSquareQuote, GitBranch, CheckSquare, HeartPulse } from 'lucide-react';
import { OverviewWidgetWrapper } from '../OverviewWidgetWrapper';
import { ProjectActivitiesData, OverviewActivityEventType } from '../../../types/overview.types';

export interface ProjectRecentActivityWidgetProps {
  data?: ProjectActivitiesData;
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
}

export function ProjectRecentActivityWidget({
  data,
  isLoading,
  isError,
  onRefresh,
}: ProjectRecentActivityWidgetProps) {
  const renderEventIcon = (type: OverviewActivityEventType) => {
    switch (type) {
      case 'GITHUB_SYNC':
        return <Github className="h-4 w-4 text-gray-900 dark:text-gray-100" />;
      case 'CLICKUP_SYNC':
      case 'TASK_SYNC':
        return <CheckSquare className="h-4 w-4 text-purple-600 dark:text-purple-400" />;
      case 'REPO_MAPPING':
        return <GitBranch className="h-4 w-4 text-indigo-500" />;
      case 'HEALTH_GENERATED':
        return <HeartPulse className="h-4 w-4 text-emerald-500" />;
      case 'RISK_GENERATED':
        return <AlertTriangle className="h-4 w-4 text-amber-500" />;
      case 'CLIENT_FEEDBACK':
        return <MessageSquareQuote className="h-4 w-4 text-blue-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const formatTimeAgo = (timeStr: string) => {
    try {
      const diffMs = Date.now() - new Date(timeStr).getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 60) return `${diffMins}m ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      return `${Math.floor(diffHours / 24)}d ago`;
    } catch {
      return timeStr;
    }
  };

  const activities = data?.activities || [];

  return (
    <OverviewWidgetWrapper
      title="Recent Activity Timeline"
      subtitle="Audit log of sync events, health score evaluations, & repo mappings"
      icon={<Activity className="h-5 w-5" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={!data || activities.length === 0}
      emptyTitle="No recent activities"
      emptyDescription="Integration events and evaluations will appear here."
      onRefresh={onRefresh}
      updatedAt={data?.updatedAt}
    >
      {activities.length > 0 && (
        <div className="flex flex-col gap-3">
          {activities.map((act) => (
            <div
              key={act.id}
              className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50/40 dark:bg-gray-900/30 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <div className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shrink-0">
                {renderEventIcon(act.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-100 truncate">{act.title}</h4>
                  <span className="text-[11px] text-gray-400 shrink-0">{formatTimeAgo(act.timestamp)}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{act.description}</p>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-400">
                  <span>Actor: {act.actor?.name || 'System'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </OverviewWidgetWrapper>
  );
}
