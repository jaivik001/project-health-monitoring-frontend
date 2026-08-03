import { History, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { HealthWidgetWrapper } from '../components/HealthWidgetWrapper';
import { HealthSnapshot } from '../types/health.types';
import { Badge } from '@/shared/components/ui/Badge';

export interface HealthHistoryWidgetProps {
  snapshots?: HealthSnapshot[];
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
  updatedAt?: string;
}

export function HealthHistoryWidget({
  snapshots = [],
  isLoading,
  isError,
  onRefresh,
  updatedAt,
}: HealthHistoryWidgetProps) {
  const renderGradeBadge = (grade: string) => {
    switch (grade) {
      case 'EXCELLENT':
        return <Badge variant="success" size="sm">EXCELLENT</Badge>;
      case 'GOOD':
        return <Badge variant="info" size="sm">GOOD</Badge>;
      case 'WARNING':
        return <Badge variant="warning" size="sm">WARNING</Badge>;
      case 'CRITICAL':
        return <Badge variant="danger" size="sm">CRITICAL</Badge>;
      default:
        return <Badge variant="neutral" size="sm">{grade}</Badge>;
    }
  };

  const renderRiskBadge = (risk: string) => {
    switch (risk) {
      case 'LOW':
        return <Badge variant="success" size="sm">Low Risk</Badge>;
      case 'MEDIUM':
        return <Badge variant="warning" size="sm">Medium Risk</Badge>;
      case 'HIGH':
      case 'CRITICAL':
        return <Badge variant="danger" size="sm">{risk} Risk</Badge>;
      default:
        return <Badge variant="neutral" size="sm">{risk}</Badge>;
    }
  };

  const renderTrendIcon = (trend?: 'UP' | 'DOWN' | 'STABLE', percentage?: number) => {
    if (trend === 'UP') {
      return (
        <span className="inline-flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400">
          <TrendingUp className="mr-1 h-3.5 w-3.5" />+{percentage || 2.5}%
        </span>
      );
    }
    if (trend === 'DOWN') {
      return (
        <span className="inline-flex items-center text-xs font-bold text-red-600 dark:text-red-400">
          <TrendingDown className="mr-1 h-3.5 w-3.5" />-{percentage || 1.5}%
        </span>
      );
    }
    return (
      <span className="inline-flex items-center text-xs font-medium text-gray-400">
        <Minus className="mr-1 h-3.5 w-3.5" />0.0%
      </span>
    );
  };

  const formatDate = (timeStr: string) => {
    try {
      const date = new Date(timeStr);
      return date.toLocaleString([], {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return timeStr;
    }
  };

  return (
    <HealthWidgetWrapper
      title="Historical Health Snapshots"
      subtitle="Immutable audit log of generated project health snapshots"
      icon={<History className="h-5 w-5 text-emerald-500" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={snapshots.length === 0}
      onRefresh={onRefresh}
      updatedAt={updatedAt}
    >
      <div className="overflow-x-auto -mx-5 sm:mx-0">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 font-semibold uppercase tracking-wider bg-gray-50/50 dark:bg-gray-900/50">
              <th className="py-2.5 px-3">Snapshot ID</th>
              <th className="py-2.5 px-3">Calculated At</th>
              <th className="py-2.5 px-3">Overall Score</th>
              <th className="py-2.5 px-3">Health Grade</th>
              <th className="py-2.5 px-3">Risk Level</th>
              <th className="py-2.5 px-3 text-right">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {snapshots.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors">
                <td className="py-3 px-3 font-mono font-semibold text-gray-700 dark:text-gray-300">
                  #{s.id}
                </td>
                <td className="py-3 px-3 text-gray-600 dark:text-gray-400 font-medium">
                  {formatDate(s.calculatedAt)}
                </td>
                <td className="py-3 px-3 font-extrabold text-gray-900 dark:text-gray-100 text-sm">
                  {s.overallScore.toFixed(1)}%
                </td>
                <td className="py-3 px-3">{renderGradeBadge(s.healthGrade)}</td>
                <td className="py-3 px-3">{renderRiskBadge(s.riskLevel)}</td>
                <td className="py-3 px-3 text-right">{renderTrendIcon(s.trend, s.trendPercentage)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </HealthWidgetWrapper>
  );
}
