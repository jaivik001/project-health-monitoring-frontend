import { MessageSquareQuote, Star } from 'lucide-react';
import { OverviewWidgetWrapper } from '../OverviewWidgetWrapper';
import { ProjectFeedbackSummaryOverviewData } from '../../../types/overview.types';
import { formatDate } from '../../../utils';

export interface ProjectRecentFeedbackWidgetProps {
  data?: ProjectFeedbackSummaryOverviewData;
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
}

export function ProjectRecentFeedbackWidget({
  data,
  isLoading,
  isError,
  onRefresh,
}: ProjectRecentFeedbackWidgetProps) {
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

  const feedbacks = data?.feedbacks || [];

  return (
    <OverviewWidgetWrapper
      title="Recent Client Feedback"
      subtitle="Client satisfaction ratings & milestone reviews"
      icon={<MessageSquareQuote className="h-5 w-5 text-blue-500" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={!data || feedbacks.length === 0}
      emptyTitle="No feedback received"
      emptyDescription="Client reviews submitted during milestone reviews will be listed here."
      onRefresh={onRefresh}
      updatedAt={data?.updatedAt}
    >
      {data && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/40">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-amber-900 dark:text-amber-200">{data.averageRating || 0}</span>
              <div className="flex items-center">{renderStars(Math.round(data.averageRating || 0))}</div>
            </div>
            <span className="text-xs font-semibold text-amber-800 dark:text-amber-300">
              {data.totalFeedbacks || 0} total submissions
            </span>
          </div>

          {feedbacks.length > 0 && (
            <div className="space-y-2">
              {feedbacks.map((fb) => (
                <div
                  key={fb.id}
                  className="p-3 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50/40 dark:bg-gray-900/30"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-gray-900 dark:text-gray-100">{fb.clientName}</span>
                    <div className="flex items-center">{renderStars(fb.rating)}</div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-300 italic mt-1 font-sans">
                    "{fb.commentPreview}"
                  </p>
                  <div className="text-[10px] text-gray-400 mt-1.5 text-right">
                    Submitted: {formatDate(fb.submittedDate)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </OverviewWidgetWrapper>
  );
}
