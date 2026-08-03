import { Layers, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { HealthWidgetWrapper } from '../components/HealthWidgetWrapper';
import { CategoryScoreItem } from '../types/health.types';

export interface CategoryBreakdownWidgetProps {
  categories?: CategoryScoreItem[];
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
  updatedAt?: string;
}

export function CategoryBreakdownWidget({
  categories = [],
  isLoading,
  isError,
  onRefresh,
  updatedAt,
}: CategoryBreakdownWidgetProps) {
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-600 dark:text-emerald-400 bg-emerald-500';
    if (score >= 70) return 'text-blue-600 dark:text-blue-400 bg-blue-500';
    if (score >= 50) return 'text-amber-600 dark:text-amber-400 bg-amber-500';
    return 'text-red-600 dark:text-red-400 bg-red-500';
  };

  const renderTrendIcon = (trend?: 'UP' | 'DOWN' | 'STABLE', percentage?: number) => {
    if (trend === 'UP') {
      return (
        <span className="inline-flex items-center text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
          <TrendingUp className="mr-0.5 h-3 w-3" />+{percentage || 2.5}%
        </span>
      );
    }
    if (trend === 'DOWN') {
      return (
        <span className="inline-flex items-center text-[11px] font-bold text-red-600 dark:text-red-400">
          <TrendingDown className="mr-0.5 h-3 w-3" />-{percentage || 1.5}%
        </span>
      );
    }
    return (
      <span className="inline-flex items-center text-[11px] font-medium text-gray-400">
        <Minus className="mr-0.5 h-3 w-3" />0.0%
      </span>
    );
  };

  return (
    <HealthWidgetWrapper
      title="Category Score Breakdown"
      subtitle="Evaluated category scores, weights, & performance trends"
      icon={<Layers className="h-5 w-5 text-emerald-500" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={categories.length === 0}
      onRefresh={onRefresh}
      updatedAt={updatedAt}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map((cat) => {
          const colorClasses = getScoreColor(cat.score).split(' ');
          const textColor = colorClasses.slice(0, 2).join(' ');
          const barBg = colorClasses[2];

          return (
            <div
              key={cat.id || cat.categoryName}
              className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-xs text-gray-900 dark:text-gray-100">{cat.categoryName}</span>
                {renderTrendIcon(cat.trend, cat.trendPercentage)}
              </div>

              <div className="flex items-baseline justify-between">
                <span className={`text-2xl font-extrabold ${textColor}`}>{cat.score.toFixed(1)}%</span>
                <span className="text-[11px] font-semibold text-gray-500">Weight: {cat.weight}%</span>
              </div>

              <div className="h-2 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  style={{ width: `${cat.score}%` }}
                  className={`h-full rounded-full transition-all duration-300 ${barBg}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </HealthWidgetWrapper>
  );
}
