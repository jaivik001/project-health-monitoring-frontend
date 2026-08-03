import { useState } from 'react';
import { LineChart as LineChartIcon } from 'lucide-react';
import { HealthWidgetWrapper } from '../components/HealthWidgetWrapper';
import { HealthTrendChart, CategoryBreakdownChart, HistoricalScoreChart } from '../charts';
import { HealthSnapshot, CategoryScoreItem } from '../types/health.types';

export interface HealthChartsWidgetProps {
  snapshots?: HealthSnapshot[];
  categories?: CategoryScoreItem[];
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
  updatedAt?: string;
}

export function HealthChartsWidget({
  snapshots = [],
  categories = [],
  isLoading,
  isError,
  onRefresh,
  updatedAt,
}: HealthChartsWidgetProps) {
  const [activeTab, setActiveTab] = useState<'trend' | 'category' | 'history'>('trend');

  const headerAction = (
    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg text-xs">
      <button
        type="button"
        onClick={() => setActiveTab('trend')}
        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
          activeTab === 'trend'
            ? 'bg-white dark:bg-gray-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
            : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-200'
        }`}
      >
        Health Trend
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('category')}
        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
          activeTab === 'category'
            ? 'bg-white dark:bg-gray-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
            : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-200'
        }`}
      >
        Category Scores
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('history')}
        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
          activeTab === 'history'
            ? 'bg-white dark:bg-gray-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
            : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-200'
        }`}
      >
        Historical Score
      </button>
    </div>
  );

  return (
    <HealthWidgetWrapper
      title="Health Analytics Charts"
      subtitle="Recharts trend analysis, category comparisons, & historical score tracking"
      icon={<LineChartIcon className="h-5 w-5 text-emerald-500" />}
      headerAction={headerAction}
      isLoading={isLoading}
      isError={isError}
      isEmpty={snapshots.length === 0 && categories.length === 0}
      onRefresh={onRefresh}
      updatedAt={updatedAt}
    >
      <div className="pt-2">
        {activeTab === 'trend' && <HealthTrendChart snapshots={snapshots} height={280} />}
        {activeTab === 'category' && <CategoryBreakdownChart categories={categories} height={280} />}
        {activeTab === 'history' && <HistoricalScoreChart snapshots={snapshots} height={280} />}
      </div>
    </HealthWidgetWrapper>
  );
}
