import { PieChart as PieChartIcon } from 'lucide-react';
import { WidgetWrapper } from '../components/WidgetWrapper';
import { ProjectStatusChart } from '../components/charts/ProjectStatusChart';
import { useProjectHealthDistributionQuery } from '../hooks/useProjectHealthDistributionQuery';
import { BaseWidgetProps } from '../types/dashboard.types';

export function ProjectHealthDistributionWidget({ className, onRefresh }: BaseWidgetProps) {
  const { data, isLoading, isError, refetch, isRefetching } = useProjectHealthDistributionQuery();

  const handleRefresh = () => {
    refetch();
    if (onRefresh) onRefresh();
  };

  return (
    <WidgetWrapper
      title="Project Health Distribution"
      subtitle="Categorization of projects by automated health state"
      icon={<PieChartIcon className="h-5 w-5" />}
      isLoading={isLoading}
      isRefreshing={isRefetching}
      isError={isError}
      onRefresh={handleRefresh}
      updatedAt={data?.updatedAt}
      className={className}
    >
      {data && (
        <div className="flex flex-col gap-4">
          <ProjectStatusChart data={data} height={200} />
          
          <div className="grid grid-cols-2 gap-2 text-xs border-t border-gray-100 dark:border-gray-800 pt-3">
            <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20">
              <span className="text-emerald-800 dark:text-emerald-300 font-medium">Healthy</span>
              <span className="font-bold text-emerald-900 dark:text-emerald-200">{data.healthy}</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-amber-50/60 dark:bg-amber-950/20">
              <span className="text-amber-800 dark:text-amber-300 font-medium">Warning</span>
              <span className="font-bold text-amber-900 dark:text-amber-200">{data.warning}</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-red-50/60 dark:bg-red-950/20">
              <span className="text-red-800 dark:text-red-300 font-medium">Critical</span>
              <span className="font-bold text-red-900 dark:text-red-200">{data.critical}</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50/60 dark:bg-gray-800/40">
              <span className="text-gray-700 dark:text-gray-300 font-medium">Neutral</span>
              <span className="font-bold text-gray-900 dark:text-gray-100">{data.neutral}</span>
            </div>
          </div>
        </div>
      )}
    </WidgetWrapper>
  );
}
