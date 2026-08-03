import { History } from 'lucide-react';
import { RiskWidgetWrapper } from '../components/RiskWidgetWrapper';
import { RiskSnapshot } from '../types/risk.types';
import { Badge } from '@/shared/components/ui/Badge';

export interface RiskHistoryWidgetProps {
  snapshots?: RiskSnapshot[];
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
  updatedAt?: string;
}

export function RiskHistoryWidget({
  snapshots = [],
  isLoading,
  isError,
  onRefresh,
  updatedAt,
}: RiskHistoryWidgetProps) {
  const renderLevelBadge = (level: string) => {
    switch (level) {
      case 'CRITICAL':
      case 'HIGH':
        return <Badge variant="danger" size="sm">{level} RISK</Badge>;
      case 'MEDIUM':
        return <Badge variant="warning" size="sm">MEDIUM RISK</Badge>;
      default:
        return <Badge variant="success" size="sm">LOW RISK</Badge>;
    }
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
    <RiskWidgetWrapper
      title="Historical Risk Snapshots"
      subtitle="Immutable audit trail of generated project risk snapshots"
      icon={<History className="h-5 w-5 text-amber-500" />}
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
              <th className="py-2.5 px-3">Overall Risk Score</th>
              <th className="py-2.5 px-3">Risk Level</th>
              <th className="py-2.5 px-3 text-right">Open Risks Count</th>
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
                <td className="py-3 px-3 font-extrabold text-amber-600 dark:text-amber-400 text-sm">
                  {s.overallRiskScore.toFixed(1)}
                </td>
                <td className="py-3 px-3">{renderLevelBadge(s.riskLevel)}</td>
                <td className="py-3 px-3 text-right font-bold text-gray-900 dark:text-gray-100">
                  {s.totalOpenRisks} open
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </RiskWidgetWrapper>
  );
}
