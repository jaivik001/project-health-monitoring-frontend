import { HeartPulse, AlertTriangle, ShieldCheck } from 'lucide-react';
import { OverviewWidgetWrapper } from '../OverviewWidgetWrapper';
import { ProjectHealthAndRiskData } from '../../../types/overview.types';
import { getHealthScoreColor } from '../../../utils';
import { Badge } from '@/shared/components/ui/Badge';

export interface HealthAndRiskSummaryWidgetProps {
  data?: ProjectHealthAndRiskData;
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
}

export function HealthAndRiskSummaryWidget({
  data,
  isLoading,
  isError,
  onRefresh,
}: HealthAndRiskSummaryWidgetProps) {
  const healthMeta = getHealthScoreColor(data?.healthSummary?.overallScore);
  const categoryScores = data?.healthSummary?.categoryScores || [];
  const openEvents = data?.riskSummary?.openEvents || [];

  return (
    <OverviewWidgetWrapper
      title="Health & Risk Summary"
      subtitle="Evaluated category scores & open risk events"
      icon={<HeartPulse className="h-5 w-5 text-emerald-500" />}
      isLoading={isLoading}
      isError={isError}
      onRefresh={onRefresh}
      updatedAt={data?.updatedAt}
    >
      {data && (
        <div className="flex flex-col gap-4">
          {/* Top Score Box */}
          <div className={`p-4 rounded-xl border flex items-center justify-between ${healthMeta.bg} ${healthMeta.border}`}>
            <div className="flex flex-col">
              <span className={`text-xs font-bold uppercase tracking-wider ${healthMeta.text}`}>
                Health Score: {data.healthSummary?.overallScore ?? 85}%
              </span>
              <span className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                Grade: {data.healthSummary?.healthGrade || 'GOOD'} | Risk: {data.healthSummary?.riskLevel || 'LOW'}
              </span>
            </div>
            <Badge variant="success" className="gap-1 text-xs">
              <ShieldCheck className="h-3.5 w-3.5" />
              Active Evaluation
            </Badge>
          </div>

          {/* Category Scores Progress Bars */}
          {categoryScores.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Category Breakdown
              </h4>
              {categoryScores.map((cat) => (
                <div key={cat.categoryName} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-gray-700 dark:text-gray-300">
                    <span>{cat.categoryName}</span>
                    <span className="font-bold">{cat.score}% (Weight: {cat.weight}%)</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${cat.score}%` }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        cat.score >= 80 ? 'bg-emerald-500' : cat.score >= 60 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Open Risk Events list */}
          <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                Active Risk Events ({data.riskSummary?.totalOpenRisks || 0})
              </h4>
            </div>
            {openEvents.length === 0 ? (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 italic">No critical open risk events detected.</p>
            ) : (
              openEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="flex items-center justify-between p-2.5 rounded-lg border border-amber-200/60 bg-amber-50/40 dark:border-amber-900/40 dark:bg-amber-950/20 text-xs"
                >
                  <span className="font-semibold text-gray-900 dark:text-gray-100 truncate">{evt.title}</span>
                  <Badge variant={evt.severity === 'CRITICAL' || evt.severity === 'HIGH' ? 'danger' : 'warning'} size="sm">
                    {evt.severity}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </OverviewWidgetWrapper>
  );
}
