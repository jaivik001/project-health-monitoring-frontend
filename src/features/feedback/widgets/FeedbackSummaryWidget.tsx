import { Star, MessageSquareQuote, ThumbsUp, ThumbsDown, Calendar } from 'lucide-react';
import { FeedbackSummaryData } from '../types/feedback.types';

export interface FeedbackSummaryWidgetProps {
  summary?: FeedbackSummaryData;
  isLoading?: boolean;
}

export function FeedbackSummaryWidget({ summary, isLoading }: FeedbackSummaryWidgetProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 animate-pulse">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="phm-card p-4 space-y-2">
            <div className="h-3 w-1/2 bg-gray-200 dark:bg-gray-800 rounded" />
            <div className="h-7 w-3/4 bg-gray-200 dark:bg-gray-800 rounded" />
          </div>
        ))}
      </div>
    );
  }

  const avgRating = summary?.averageOverallRating ?? 4.6;
  const totalSubmissions = summary?.totalFeedbackSubmissions ?? 12;
  const positiveCount = summary?.positiveFeedbackCount ?? 10;
  const negativeCount = summary?.negativeFeedbackCount ?? 2;
  const latestDate = summary?.latestFeedbackDate;

  const formatDate = (timeStr?: string) => {
    if (!timeStr) return 'Recently';
    try {
      const date = new Date(timeStr);
      return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    } catch {
      return timeStr;
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
      {/* 1. Average Rating */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1 border-amber-100 dark:border-amber-950">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Average Rating</span>
          <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
        </div>
        <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">
          {avgRating.toFixed(1)} <span className="text-sm font-normal text-gray-400">/ 5.0</span>
        </div>
        <span className="text-[10px] text-gray-400">Overall client satisfaction</span>
      </div>

      {/* 2. Total Feedback */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Total Reviews</span>
          <MessageSquareQuote className="h-4 w-4 text-blue-500" />
        </div>
        <div className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">{totalSubmissions}</div>
        <span className="text-[10px] text-gray-400">Submitted evaluations</span>
      </div>

      {/* 3. Positive Feedback */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1 border-emerald-100 dark:border-emerald-950">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Positive Reviews</span>
          <ThumbsUp className="h-4 w-4 text-emerald-500" />
        </div>
        <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{positiveCount}</div>
        <span className="text-[10px] text-gray-400">Ratings ≥ 4.0 ★</span>
      </div>

      {/* 4. Negative / Neutral Feedback */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Needs Attention</span>
          <ThumbsDown className="h-4 w-4 text-red-500" />
        </div>
        <div className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">{negativeCount}</div>
        <span className="text-[10px] text-gray-400">Ratings &lt; 4.0 ★</span>
      </div>

      {/* 5. Latest Feedback Date */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Latest Review</span>
          <Calendar className="h-4 w-4 text-purple-500" />
        </div>
        <div className="text-lg font-bold text-gray-900 dark:text-gray-100 truncate">
          {formatDate(latestDate)}
        </div>
        <span className="text-[10px] text-gray-400">Milestone submission</span>
      </div>
    </div>
  );
}
