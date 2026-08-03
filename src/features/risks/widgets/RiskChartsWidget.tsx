import { useState } from 'react';
import { LineChart as LineChartIcon } from 'lucide-react';
import { RiskWidgetWrapper } from '../components/RiskWidgetWrapper';
import { RiskDistributionChart, RiskTrendChart, RiskSeverityBreakdownChart } from '../charts';
import { RiskSnapshot } from '../types/risk.types';

export interface RiskChartsWidgetProps {
  snapshot?: RiskSnapshot;
  snapshots?: RiskSnapshot[];
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
  updatedAt?: string;
}

export function RiskChartsWidget({
  snapshot,
  snapshots = [],
  isLoading,
  isError,
  onRefresh,
  updatedAt,
}: RiskChartsWidgetProps) {
  const [activeTab, setActiveTab] = useState<'distribution' | 'trend' | 'breakdown'>('distribution');

  const headerAction = (
    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg text-xs">
      <button
        type="button"
        onClick={() => setActiveTab('distribution')}
        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
          activeTab === 'distribution'
            ? 'bg-white dark:bg-gray-700 text-amber-600 dark:text-amber-400 shadow-sm'
            : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-200'
        }`}
      >
        Distribution
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('trend')}
        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
          activeTab === 'trend'
            ? 'bg-white dark:bg-gray-700 text-amber-600 dark:text-amber-400 shadow-sm'
            : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-200'
        }`}
      >
        Risk Trend
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('breakdown')}
        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
          activeTab === 'breakdown'
            ? 'bg-white dark:bg-gray-700 text-amber-600 dark:text-amber-400 shadow-sm'
            : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-200'
        }`}
      >
        Severity Bar
      </button>
    </div>
  );

  return (
    <RiskWidgetWrapper
      title="Risk Analytics & Visual Distribution"
      subtitle="Recharts donut severity distribution, risk trend curve, & status breakdown"
      icon={<LineChartIcon className="h-5 w-5 text-amber-500" />}
      headerAction={headerAction}
      isLoading={isLoading}
      isError={isError}
      isEmpty={!snapshot && snapshots.length === 0}
      onRefresh={onRefresh}
      updatedAt={updatedAt}
    >
      <div className="pt-2">
        {activeTab === 'distribution' && <RiskDistributionChart snapshot={snapshot} height={280} />}
        {activeTab === 'trend' && <RiskTrendChart snapshots={snapshots} height={280} />}
        {activeTab === 'breakdown' && <RiskSeverityBreakdownChart snapshot={snapshot} height={280} />}
      </div>
    </RiskWidgetWrapper>
  );
}
