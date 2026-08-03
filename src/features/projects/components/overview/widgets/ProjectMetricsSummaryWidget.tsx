import { GitCommit, CheckSquare, Zap, Shield, Bug } from 'lucide-react';
import { OverviewWidgetWrapper } from '../OverviewWidgetWrapper';
import { ProjectMetricsSummaryData } from '../../../types/overview.types';

export interface ProjectMetricsSummaryWidgetProps {
  data?: ProjectMetricsSummaryData;
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
}

export function ProjectMetricsSummaryWidget({
  data,
  isLoading,
  isError,
  onRefresh,
}: ProjectMetricsSummaryWidgetProps) {
  return (
    <OverviewWidgetWrapper
      title="Engineering Metrics Summary"
      subtitle="Code velocity, quality score, & task delivery metrics"
      icon={<Zap className="h-5 w-5 text-indigo-500" />}
      isLoading={isLoading}
      isError={isError}
      onRefresh={onRefresh}
      updatedAt={data?.updatedAt}
    >
      {data && (
        <div className="grid grid-cols-2 gap-3">
          {/* Commits */}
          <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-gray-500">Commits</span>
              <GitCommit className="h-4 w-4 text-indigo-500" />
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-2">{data.commitCount}</p>
            <span className="text-[10px] text-gray-400 mt-0.5 block">{data.pullRequestMerged} merged PRs</span>
          </div>

          {/* Completed Tasks */}
          <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-gray-500">Completed Tasks</span>
              <CheckSquare className="h-4 w-4 text-emerald-500" />
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-2">{data.completedTasks} / {data.totalTasks}</p>
            <span className="text-[10px] text-gray-400 mt-0.5 block">
              {Math.round((data.completedTasks / Math.max(1, data.totalTasks)) * 100)}% completion rate
            </span>
          </div>

          {/* Code Quality */}
          <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-gray-500">Code Quality</span>
              <Shield className="h-4 w-4 text-blue-500" />
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-2">{data.codeQualityScore} / 100</p>
            <span className="text-[10px] text-gray-400 mt-0.5 block">Static analysis index</span>
          </div>

          {/* Open Issues */}
          <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-gray-500">Open Issues</span>
              <Bug className="h-4 w-4 text-amber-500" />
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-2">{data.openIssuesCount}</p>
            <span className="text-[10px] text-gray-400 mt-0.5 block">Velocity: {data.velocity} pts/sprint</span>
          </div>
        </div>
      )}
    </OverviewWidgetWrapper>
  );
}
