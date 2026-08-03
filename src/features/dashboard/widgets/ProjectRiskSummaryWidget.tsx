import { AlertTriangle } from 'lucide-react';
import { WidgetWrapper } from '../components/WidgetWrapper';
import { RiskDistributionChart } from '../components/charts/RiskDistributionChart';
import { useProjectRiskSummaryQuery } from '../hooks/useProjectRiskSummaryQuery';
import { BaseWidgetProps } from '../types/dashboard.types';

export function ProjectRiskSummaryWidget({ className, onRefresh }: BaseWidgetProps) {
  const { data, isLoading, isError, refetch, isRefetching } = useProjectRiskSummaryQuery();

  const handleRefresh = () => {
    refetch();
    if (onRefresh) onRefresh();
  };

  return (
    <WidgetWrapper
      title="Project Risk Summary"
      subtitle="Active risk indicators across code quality, sprints, & security"
      icon={<AlertTriangle className="h-5 w-5 text-amber-500" />}
      isLoading={isLoading}
      isRefreshing={isRefetching}
      isError={isError}
      onRefresh={handleRefresh}
      updatedAt={data?.updatedAt}
      className={className}
    >
      {data && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            <div className="p-2 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50">
              <span className="text-[10px] font-bold uppercase text-red-700 dark:text-red-300">Critical</span>
              <p className="text-lg font-extrabold text-red-900 dark:text-red-200 mt-0.5">{data.critical}</p>
            </div>
            <div className="p-2 rounded-lg bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/50">
              <span className="text-[10px] font-bold uppercase text-orange-700 dark:text-orange-300">High</span>
              <p className="text-lg font-extrabold text-orange-900 dark:text-orange-200 mt-0.5">{data.high}</p>
            </div>
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50">
              <span className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">Medium</span>
              <p className="text-lg font-extrabold text-amber-900 dark:text-amber-200 mt-0.5">{data.medium}</p>
            </div>
            <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50">
              <span className="text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300">Low</span>
              <p className="text-lg font-extrabold text-blue-900 dark:text-blue-200 mt-0.5">{data.low}</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
              Top Risk Categories
            </h4>
            <RiskDistributionChart categories={data.categories} height={180} />
          </div>
        </div>
      )}
    </WidgetWrapper>
  );
}
