import { Activity, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { WidgetWrapper } from '../components/WidgetWrapper';
import { HealthTrendChart } from '../components/charts/HealthTrendChart';
import { useOrganizationHealthQuery } from '../hooks/useOrganizationHealthQuery';
import { BaseWidgetProps } from '../types/dashboard.types';

export function OrganizationHealthWidget({ className, onRefresh }: BaseWidgetProps) {
  const { data, isLoading, isError, refetch, isRefetching } = useOrganizationHealthQuery();

  const handleRefresh = () => {
    refetch();
    if (onRefresh) onRefresh();
  };

  const getScoreColorClass = (score: number) => {
    if (score >= 80) return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800';
    if (score >= 60) return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800';
    return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800';
  };

  return (
    <WidgetWrapper
      title="Organization Health Index"
      subtitle="Aggregated health metrics across all active projects"
      icon={<Activity className="h-5 w-5" />}
      isLoading={isLoading}
      isRefreshing={isRefetching}
      isError={isError}
      onRefresh={handleRefresh}
      updatedAt={data?.updatedAt}
      className={className}
    >
      {data && (
        <div className="flex flex-col gap-5">
          {/* Top Score Card Header */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className={`p-4 rounded-xl border flex flex-col justify-between ${getScoreColorClass(data.overallScore)}`}>
              <span className="text-xs font-semibold uppercase tracking-wider opacity-80">Health Score</span>
              <div className="flex items-baseline justify-between mt-2">
                <span className="text-3xl font-extrabold">{data.overallScore}</span>
                <span className="text-xs font-medium opacity-75">/ 100</span>
              </div>
              <div className="flex items-center gap-1 mt-2 text-xs font-semibold">
                {data.trend === 'UP' ? (
                  <>
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>+{data.trendPercentage}% vs last week</span>
                  </>
                ) : data.trend === 'DOWN' ? (
                  <>
                    <TrendingDown className="h-3.5 w-3.5" />
                    <span>-{data.trendPercentage}% vs last week</span>
                  </>
                ) : (
                  <>
                    <Minus className="h-3.5 w-3.5" />
                    <span>Stable</span>
                  </>
                )}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50 flex flex-col justify-between">
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Active Projects</span>
              <span className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-2">{data.totalProjects}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-2">Currently monitored</span>
            </div>

            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50 flex flex-col justify-between overflow-hidden">
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Health Breakdown</span>
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="phm-badge-good text-[11px] font-bold px-2 py-0.5 whitespace-nowrap">{data.healthyCount} Good</span>
                <span className="phm-badge-warning text-[11px] font-bold px-2 py-0.5 whitespace-nowrap">{data.warningCount} Warning</span>
                <span className="phm-badge-danger text-[11px] font-bold px-2 py-0.5 whitespace-nowrap">{data.criticalCount} Danger</span>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-2">Status distribution</span>
            </div>
          </div>

          {/* Historical Trend Recharts Area */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                30-Day Health Score Trend
              </h4>
            </div>
            <HealthTrendChart data={data.historicalTrend} height={180} />
          </div>
        </div>
      )}
    </WidgetWrapper>
  );
}
