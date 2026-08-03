import { Github, MessageSquareQuote, CheckSquare, Sparkles, TrendingUp, TrendingDown } from 'lucide-react';
import { HealthWidgetWrapper } from '../components/HealthWidgetWrapper';
import { TopContributorsData } from '../types/health.types';
import { Badge } from '@/shared/components/ui/Badge';

export interface TopContributorsWidgetProps {
  data?: TopContributorsData;
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
}

export function TopContributorsWidget({
  data,
  isLoading,
  isError,
  onRefresh,
}: TopContributorsWidgetProps) {
  const github = data?.sources?.github;
  const clickup = data?.sources?.clickup;
  const feedback = data?.sources?.clientFeedback;
  const pos = data?.mostPositiveMetric;
  const neg = data?.mostNegativeMetric;

  return (
    <HealthWidgetWrapper
      title="Top Impact Contributors"
      subtitle="Integration data source impact scores & positive/negative driver metrics"
      icon={<Sparkles className="h-5 w-5 text-amber-500" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={!data}
      onRefresh={onRefresh}
      updatedAt={data?.updatedAt}
    >
      {data && (
        <div className="space-y-4">
          {/* Data Sources Impact Cards */}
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
              <p className="text-xl font-extrabold text-gray-900 dark:text-gray-100 pt-1">
                {github?.impactScore ?? 92}%
              </p>
              <span className="text-[10px] text-gray-400 block">{github?.activeRepos ?? 3} active repositories</span>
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
              <p className="text-xl font-extrabold text-gray-900 dark:text-gray-100 pt-1">
                {clickup?.impactScore ?? 85}%
              </p>
              <span className="text-[10px] text-gray-400 block">{clickup?.syncedTasks ?? 42} synced tasks</span>
            </div>

            {/* Client Feedback */}
            <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                  <MessageSquareQuote className="h-4 w-4 text-blue-500" /> Feedback
                </span>
                <Badge variant="info" size="sm">{feedback?.averageRating ?? 4.8}★ Rating</Badge>
              </div>
              <p className="text-xl font-extrabold text-gray-900 dark:text-gray-100 pt-1">
                {feedback?.impactScore ?? 94}%
              </p>
              <span className="text-[10px] text-gray-400 block">{feedback?.totalReviews ?? 12} reviews submitted</span>
            </div>
          </div>

          {/* Positive vs Negative Driver Metric Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
            {/* Most Positive Metric */}
            <div className="p-3.5 rounded-xl border border-emerald-200/60 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/20 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                  <TrendingUp className="h-3.5 w-3.5" /> Most Positive Driver
                </span>
                <Badge variant="success" size="sm">+{pos?.impactPercentage ?? 94}%</Badge>
              </div>
              <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-100 pt-0.5">
                {pos?.title || 'Pull Request Merge Speed'}
              </h4>
              <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-snug">
                {pos?.detail || 'PR turnarounds are operating at optimal velocity.'}
              </p>
            </div>

            {/* Most Negative Metric */}
            <div className="p-3.5 rounded-xl border border-red-200/60 bg-red-50/40 dark:border-red-900/40 dark:bg-red-950/20 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-700 dark:text-red-300 flex items-center gap-1">
                  <TrendingDown className="h-3.5 w-3.5" /> Key Friction Metric
                </span>
                <Badge variant="danger" size="sm">-{neg?.impactPercentage ?? 12}%</Badge>
              </div>
              <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-100 pt-0.5">
                {neg?.title || 'Weekend Commit Frequency Drop'}
              </h4>
              <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-snug">
                {neg?.detail || 'Commit volume drops during non-working weekend hours.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </HealthWidgetWrapper>
  );
}
