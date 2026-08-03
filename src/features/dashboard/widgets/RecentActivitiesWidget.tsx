import { Activity, Github, AlertTriangle, MessageSquareQuote, Cpu } from 'lucide-react';
import { WidgetWrapper } from '../components/WidgetWrapper';
import { useRecentActivitiesQuery } from '../hooks/useRecentActivitiesQuery';
import { BaseWidgetProps, ActivityEventType } from '../types/dashboard.types';

export function RecentActivitiesWidget({ className, onRefresh }: BaseWidgetProps) {
  const { data, isLoading, isError, refetch, isRefetching } = useRecentActivitiesQuery();

  const handleRefresh = () => {
    refetch();
    if (onRefresh) onRefresh();
  };

  const renderEventIcon = (type: ActivityEventType) => {
    switch (type) {
      case 'GITHUB_SYNC':
        return <Github className="h-4 w-4 text-gray-900 dark:text-gray-100" />;
      case 'CLICKUP_SYNC':
        return (
          <div className="h-4 w-4 rounded bg-purple-600 text-white text-[9px] font-bold flex items-center justify-center">
            CU
          </div>
        );
      case 'HEALTH_GENERATED':
        return <Activity className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
      case 'RISK_GENERATED':
        return <AlertTriangle className="h-4 w-4 text-amber-500" />;
      case 'FEEDBACK_SUBMITTED':
        return <MessageSquareQuote className="h-4 w-4 text-blue-500" />;
      default:
        return <Cpu className="h-4 w-4 text-gray-500" />;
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

  return (
    <WidgetWrapper
      title="Recent Activity Stream"
      subtitle="Real-time audit log of automated syncs, evaluations, & feedback events"
      icon={<Activity className="h-5 w-5" />}
      isLoading={isLoading}
      isRefreshing={isRefetching}
      isError={isError}
      isEmpty={!data || data.activities.length === 0}
      emptyTitle="No recent activities"
      emptyDescription="Integration syncs and evaluations will appear here."
      onRefresh={handleRefresh}
      updatedAt={data?.updatedAt}
      className={className}
    >
      {data && (
        <div className="flex flex-col gap-3">
          {data.activities.map((act) => (
            <div
              key={act.id}
              className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50/40 dark:bg-gray-900/30 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <div className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-xs border border-gray-200 dark:border-gray-700 shrink-0">
                {renderEventIcon(act.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-100 truncate">{act.title}</h4>
                  <span className="text-[11px] text-gray-400 shrink-0">{formatTimeAgo(act.timestamp)}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{act.description}</p>
                <div className="flex items-center gap-2 mt-1.5 text-[11px] text-gray-400">
                  <span>Actor: {act.actor.name}</span>
                  <span>•</span>
                  <span className="capitalize text-brand-600 dark:text-brand-400 font-medium">{act.type.replace('_', ' ')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </WidgetWrapper>
  );
}
