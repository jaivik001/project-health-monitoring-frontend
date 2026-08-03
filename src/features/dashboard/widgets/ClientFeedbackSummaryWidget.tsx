import { Star, MessageSquare, ThumbsUp } from 'lucide-react';
import { WidgetWrapper } from '../components/WidgetWrapper';
import { useClientFeedbackSummaryQuery } from '../hooks/useClientFeedbackSummaryQuery';
import { BaseWidgetProps } from '../types/dashboard.types';

export function ClientFeedbackSummaryWidget({ className, onRefresh }: BaseWidgetProps) {
  const { data, isLoading, isError, refetch, isRefetching } = useClientFeedbackSummaryQuery();

  const handleRefresh = () => {
    refetch();
    if (onRefresh) onRefresh();
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-3.5 w-3.5 ${
          i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300 dark:text-gray-700'
        }`}
      />
    ));
  };

  return (
    <WidgetWrapper
      title="Client Feedback Summary"
      subtitle="Client satisfaction rating, NPS indicators, & recent reviews"
      icon={<MessageSquare className="h-5 w-5 text-blue-500" />}
      isLoading={isLoading}
      isRefreshing={isRefetching}
      isError={isError}
      onRefresh={handleRefresh}
      updatedAt={data?.updatedAt}
      className={className}
    >
      {data && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Average CSAT */}
            <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/50 dark:border-amber-900/50 dark:bg-amber-950/20 flex flex-col justify-between">
              <span className="text-xs font-semibold text-amber-800 dark:text-amber-300">Average Rating</span>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-3xl font-extrabold text-amber-900 dark:text-amber-200">{data.averageRating}</span>
                <div className="flex items-center">{renderStars(Math.round(data.averageRating))}</div>
              </div>
              <span className="text-[11px] text-amber-700 dark:text-amber-400 mt-1">{data.totalFeedbacks} total responses</span>
            </div>

            {/* Net Promoter Score */}
            <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/20 flex flex-col justify-between">
              <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">NPS Score</span>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-3xl font-extrabold text-emerald-900 dark:text-emerald-200">+{data.promoterScore}</span>
                <ThumbsUp className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <span className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-1">Excellent client loyalty</span>
            </div>

            {/* Rating Breakdown */}
            <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/40 flex flex-col justify-center space-y-1.5">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = data.ratingDistribution[stars as keyof typeof data.ratingDistribution] || 0;
                const percentage = data.totalFeedbacks > 0 ? (count / data.totalFeedbacks) * 100 : 0;
                return (
                  <div key={stars} className="flex items-center gap-2 text-[11px]">
                    <span className="w-3 font-semibold text-gray-700 dark:text-gray-300">{stars}★</span>
                    <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div style={{ width: `${percentage}%` }} className="h-full bg-amber-400 rounded-full" />
                    </div>
                    <span className="w-6 text-right text-gray-500">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Reviews list */}
          <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-gray-800">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Latest Client Reviews
            </h4>
            {data.latestFeedbacks.map((fb) => (
              <div
                key={fb.id}
                className="p-3 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-900/20"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-gray-900 dark:text-gray-100">{fb.clientName}</span>
                  <div className="flex items-center">{renderStars(fb.rating)}</div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 italic mt-1 font-sans">"{fb.comment}"</p>
                <div className="flex justify-between text-[10px] text-gray-400 mt-1.5">
                  <span>Project: {fb.projectName}</span>
                  <span>{new Date(fb.date).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </WidgetWrapper>
  );
}
