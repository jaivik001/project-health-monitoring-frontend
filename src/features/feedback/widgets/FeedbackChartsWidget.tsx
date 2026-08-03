import { useState } from 'react';
import { LineChart as LineChartIcon } from 'lucide-react';
import { FeedbackWidgetWrapper } from '../components/FeedbackWidgetWrapper';
import { RatingTrendChart, RatingDistributionChart, MonthlyFeedbackCountChart } from '../charts';
import { FeedbackItem, FeedbackSummaryData } from '../types/feedback.types';

export interface FeedbackChartsWidgetProps {
  feedbacks?: FeedbackItem[];
  summary?: FeedbackSummaryData;
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
  updatedAt?: string;
}

export function FeedbackChartsWidget({
  feedbacks = [],
  summary,
  isLoading,
  isError,
  onRefresh,
  updatedAt,
}: FeedbackChartsWidgetProps) {
  const [activeTab, setActiveTab] = useState<'trend' | 'distribution' | 'monthly'>('trend');

  const headerAction = (
    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg text-xs">
      <button
        type="button"
        onClick={() => setActiveTab('trend')}
        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
          activeTab === 'trend'
            ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
            : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-200'
        }`}
      >
        Rating Trend
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('distribution')}
        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
          activeTab === 'distribution'
            ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
            : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-200'
        }`}
      >
        Distribution
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('monthly')}
        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
          activeTab === 'monthly'
            ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
            : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-200'
        }`}
      >
        Monthly Volume
      </button>
    </div>
  );

  return (
    <FeedbackWidgetWrapper
      title="Client Rating Analytics & Trends"
      subtitle="Recharts rating evolution, 5-star distribution curve, & monthly feedback volume"
      icon={<LineChartIcon className="h-5 w-5 text-blue-500" />}
      headerAction={headerAction}
      isLoading={isLoading}
      isError={isError}
      isEmpty={feedbacks.length === 0 && !summary}
      onRefresh={onRefresh}
      updatedAt={updatedAt}
    >
      <div className="pt-2">
        {activeTab === 'trend' && <RatingTrendChart feedbacks={feedbacks} height={280} />}
        {activeTab === 'distribution' && <RatingDistributionChart summary={summary} height={280} />}
        {activeTab === 'monthly' && <MonthlyFeedbackCountChart summary={summary} height={280} />}
      </div>
    </FeedbackWidgetWrapper>
  );
}
