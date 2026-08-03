import { FolderKanban, CheckCircle2, PauseCircle, Archive, ArrowUpRight } from 'lucide-react';
import { WidgetWrapper } from '../components/WidgetWrapper';
import { useProjectsSummaryQuery } from '../hooks/useProjectsSummaryQuery';
import { BaseWidgetProps } from '../types/dashboard.types';

export function ProjectsSummaryWidget({ className, onRefresh }: BaseWidgetProps) {
  const { data, isLoading, isError, refetch, isRefetching } = useProjectsSummaryQuery();

  const handleRefresh = () => {
    refetch();
    if (onRefresh) onRefresh();
  };

  return (
    <WidgetWrapper
      title="Projects Summary"
      subtitle="Overview of workspace projects across all lifecycle states"
      icon={<FolderKanban className="h-5 w-5" />}
      isLoading={isLoading}
      isRefreshing={isRefetching}
      isError={isError}
      onRefresh={handleRefresh}
      updatedAt={data?.updatedAt}
      className={className}
    >
      {data && (
        <div className="flex flex-col justify-between h-full gap-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Total Active */}
            <div className="p-3.5 rounded-xl border border-brand-200 bg-brand-50/50 dark:border-brand-900/50 dark:bg-brand-950/20">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-brand-700 dark:text-brand-300">Active</span>
                <FolderKanban className="h-4 w-4 text-brand-600 dark:text-brand-400" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-2">{data.active}</p>
              <div className="flex items-center text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-medium">
                <ArrowUpRight className="h-3 w-3 mr-0.5" />
                +{data.activeGrowth}% this month
              </div>
            </div>

            {/* Completed */}
            <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/20">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">Completed</span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-2">{data.completed}</p>
              <span className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 block">Successfully delivered</span>
            </div>

            {/* On-Hold */}
            <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/50 dark:border-amber-900/50 dark:bg-amber-950/20">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">On-Hold</span>
                <PauseCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-2">{data.onHold}</p>
              <span className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 block">Pending approval</span>
            </div>

            {/* Archived */}
            <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Archived</span>
                <Archive className="h-4 w-4 text-gray-500" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-2">{data.archived}</p>
              <span className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 block">Historical records</span>
            </div>
          </div>

          {/* Progress bar visual */}
          <div className="space-y-1.5 pt-2 border-t border-gray-100 dark:border-gray-800">
            <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
              <span>Total Workspace Projects</span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">{data.total} Projects</span>
            </div>
            <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden flex">
              <div
                style={{ width: `${(data.active / data.total) * 100}%` }}
                className="bg-brand-500 transition-all duration-300"
                title={`Active: ${data.active}`}
              />
              <div
                style={{ width: `${(data.completed / data.total) * 100}%` }}
                className="bg-emerald-500 transition-all duration-300"
                title={`Completed: ${data.completed}`}
              />
              <div
                style={{ width: `${(data.onHold / data.total) * 100}%` }}
                className="bg-amber-500 transition-all duration-300"
                title={`On-Hold: ${data.onHold}`}
              />
              <div
                style={{ width: `${(data.archived / data.total) * 100}%` }}
                className="bg-gray-400 transition-all duration-300"
                title={`Archived: ${data.archived}`}
              />
            </div>
          </div>
        </div>
      )}
    </WidgetWrapper>
  );
}
