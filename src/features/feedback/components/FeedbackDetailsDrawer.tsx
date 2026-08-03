import { X, Star, Calendar, Building, MessageSquareQuote, Layers } from 'lucide-react';
import { FeedbackItem } from '../types/feedback.types';
import { Avatar } from '@/shared/components/ui/Avatar';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';

export interface FeedbackDetailsDrawerProps {
  feedback: FeedbackItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function FeedbackDetailsDrawer({ feedback, isOpen, onClose }: FeedbackDetailsDrawerProps) {
  if (!isOpen || !feedback) return null;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.round(rating)
            ? 'text-amber-400 fill-amber-400'
            : 'text-gray-300 dark:text-gray-700'
        }`}
      />
    ));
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
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white dark:bg-gray-900 h-full shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-gray-200 dark:border-gray-800 p-6 space-y-6">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
          <div className="flex items-center gap-2">
            <MessageSquareQuote className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Feedback Details</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Client & Rating Banner */}
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50/70 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800">
            <Avatar name={feedback.clientName} size="lg" />
            <div className="flex-1 min-w-0">
              <h4 className="text-base font-bold text-gray-900 dark:text-gray-100 truncate">
                {feedback.clientName}
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5">
                <Building className="h-3.5 w-3.5 text-purple-500" />
                {feedback.clientCompany || 'Acme Corp'} ({feedback.clientRole || 'Client Representative'})
              </p>
              <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                <Calendar className="h-3.5 w-3.5" />
                Submitted: {formatDate(feedback.submittedAt)}
              </p>
            </div>
          </div>

          {/* Overall Rating Score Card */}
          <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/40 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Overall Satisfaction
              </span>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-3xl font-extrabold text-amber-900 dark:text-amber-200">
                  {feedback.overallRating.toFixed(1)}
                </span>
                <div className="flex items-center">{renderStars(feedback.overallRating)}</div>
              </div>
            </div>
            <Badge variant={feedback.overallRating >= 4 ? 'success' : 'warning'} size="md">
              {feedback.overallRating >= 4 ? 'Positive Review' : 'Needs Attention'}
            </Badge>
          </div>

          {/* Detailed Comment Box */}
          {feedback.comment && (
            <div className="space-y-1.5">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-1">
                <MessageSquareQuote className="h-3.5 w-3.5 text-blue-500" /> Client Review Comments
              </h5>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700 text-xs text-gray-700 dark:text-gray-300 italic leading-relaxed">
                "{feedback.comment}"
              </div>
            </div>
          )}

          {/* Category Breakdown Ratings */}
          {feedback.ratings && feedback.ratings.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-gray-100 dark:border-gray-800">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-1">
                <Layers className="h-3.5 w-3.5 text-brand-500" /> Category Rating Breakdown
              </h5>
              <div className="space-y-2.5">
                {feedback.ratings.map((cat) => (
                  <div key={cat.id || cat.feedbackCategoryId} className="p-3 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50/40 dark:bg-gray-900/30 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-gray-900 dark:text-gray-100">{cat.categoryName}</span>
                      <div className="flex items-center gap-1 font-bold text-amber-500">
                        <span>{cat.rating.toFixed(1)}</span> ★
                      </div>
                    </div>
                    {cat.comment && (
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 italic">"{cat.comment}"</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-end">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close Details
          </Button>
        </div>
      </div>
    </div>
  );
}
