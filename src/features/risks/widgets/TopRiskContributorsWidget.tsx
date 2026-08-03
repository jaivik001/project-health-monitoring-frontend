import { Github, CheckSquare, MessageSquareQuote, Flame, Repeat, ShieldAlert } from 'lucide-react';
import { RiskWidgetWrapper } from '../components/RiskWidgetWrapper';
import { TopRiskContributorsData } from '../types/risk.types';
import { Badge } from '@/shared/components/ui/Badge';

export interface TopRiskContributorsWidgetProps {
  data?: TopRiskContributorsData;
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
}

export function TopRiskContributorsWidget({
  data,
  isLoading,
  isError,
  onRefresh,
}: TopRiskContributorsWidgetProps) {
  const github = data?.sources?.github;
  const clickup = data?.sources?.clickup;
  const feedback = data?.sources?.clientFeedback;
  const frequent = data?.mostFrequentRisk;
  const highest = data?.highestSeverityRisk;

  return (
    <RiskWidgetWrapper
      title="Top Risk Contributors & Drivers"
      subtitle="Integration vulnerability impact & highest frequency/severity drivers"
      icon={<ShieldAlert className="h-5 w-5 text-red-500" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={!data}
      onRefresh={onRefresh}
      updatedAt={data?.updatedAt}
    >
      {data && (
        <div className="space-y-4">
          {/* Integration Sources Risk Impact */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* GitHub */}
            <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                  <Github className="h-4 w-4" /> GitHub
                </span>
                <Badge variant={github?.connected ? 'success' : 'danger'} size="sm">
                  {github?.connected ? 'Connected' : 'Offline'}
                </Badge>
              </div>
              <p className="text-xl font-extrabold text-amber-600 dark:text-amber-400 pt-1">
                {github?.impactScore ?? 45}%
              </p>
              <span className="text-[10px] text-gray-400 block">{github?.activeRisksCount ?? 2} active risks</span>
            </div>

            {/* ClickUp */}
            <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                  <CheckSquare className="h-4 w-4 text-purple-500" /> ClickUp
                </span>
                <Badge variant={clickup?.connected ? 'success' : 'danger'} size="sm">
                  {clickup?.connected ? 'Connected' : 'Offline'}
                </Badge>
              </div>
              <p className="text-xl font-extrabold text-amber-600 dark:text-amber-400 pt-1">
                {clickup?.impactScore ?? 35}%
              </p>
              <span className="text-[10px] text-gray-400 block">{clickup?.overdueTaskRisksCount ?? 1} task alerts</span>
            </div>

            {/* Client Feedback */}
            <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                  <MessageSquareQuote className="h-4 w-4 text-blue-500" /> Feedback
                </span>
                <Badge variant="info" size="sm">Rating Impact</Badge>
              </div>
              <p className="text-xl font-extrabold text-amber-600 dark:text-amber-400 pt-1">
                {feedback?.impactScore ?? 20}%
              </p>
              <span className="text-[10px] text-gray-400 block">{feedback?.lowRatingRisksCount ?? 1} rating warnings</span>
            </div>
          </div>

          {/* Frequent vs Highest Severity Risk Drivers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
            {/* Most Frequent Risk */}
            <div className="p-3.5 rounded-xl border border-amber-200/60 bg-amber-50/40 dark:border-amber-900/40 dark:bg-amber-950/20 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1">
                  <Repeat className="h-3.5 w-3.5 text-amber-500" /> Most Frequent Risk
                </span>
                <Badge variant="warning" size="sm">{frequent?.occurrencesCount || 4}x triggered</Badge>
              </div>
              <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-100 pt-0.5">
                {frequent?.title || 'Pending PR Review Staleness'}
              </h4>
              <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-snug">
                {frequent?.detail || 'High frequency occurrence across pull request review workflows.'}
              </p>
            </div>

            {/* Highest Severity Risk */}
            <div className="p-3.5 rounded-xl border border-red-200/60 bg-red-50/40 dark:border-red-900/40 dark:bg-red-950/20 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-700 dark:text-red-300 flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-red-500" /> Highest Severity Risk
                </span>
                <Badge variant="danger" size="sm">{highest?.severity || 'CRITICAL'}</Badge>
              </div>
              <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-100 pt-0.5">
                {highest?.title || 'Overdue Sprint Deliverable Task'}
              </h4>
              <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-snug">
                {highest?.detail || 'Critical task milestone delayed beyond scheduled release target.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </RiskWidgetWrapper>
  );
}
