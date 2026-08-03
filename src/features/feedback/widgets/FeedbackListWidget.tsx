import { useState, useMemo } from 'react';
import { Search, Filter, Star, Eye, MessageSquareQuote, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
import { FeedbackWidgetWrapper } from '../components/FeedbackWidgetWrapper';
import { FeedbackItem } from '../types/feedback.types';
import { RATING_FILTER_OPTIONS } from '../constants/feedback.constants';
import { Avatar } from '@/shared/components/ui/Avatar';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';

export interface FeedbackListWidgetProps {
  feedbacks?: FeedbackItem[];
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
  onViewDetails?: (feedback: FeedbackItem) => void;
  updatedAt?: string;
}

export function FeedbackListWidget({
  feedbacks = [],
  isLoading,
  isError,
  onRefresh,
  onViewDetails,
  updatedAt,
}: FeedbackListWidgetProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState<number | 'ALL'>('ALL');
  const [sortField, setSortField] = useState<'submittedAt' | 'overallRating'>('submittedAt');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('DESC');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // Filter & Sort feedbacks
  const filteredFeedbacks = useMemo(() => {
    return feedbacks
      .filter((fb) => {
        const matchesSearch =
          !searchTerm ||
          fb.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (fb.clientCompany && fb.clientCompany.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (fb.comment && fb.comment.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesRating =
          ratingFilter === 'ALL' || Math.round(fb.overallRating) === Number(ratingFilter);

        return matchesSearch && matchesRating;
      })
      .sort((a, b) => {
        if (sortField === 'overallRating') {
          return sortOrder === 'DESC' ? b.overallRating - a.overallRating : a.overallRating - b.overallRating;
        } else {
          const timeA = new Date(a.submittedAt).getTime();
          const timeB = new Date(b.submittedAt).getTime();
          return sortOrder === 'DESC' ? timeB - timeA : timeA - timeB;
        }
      });
  }, [feedbacks, searchTerm, ratingFilter, sortField, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredFeedbacks.length / pageSize));
  const paginatedFeedbacks = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredFeedbacks.slice(start, start + pageSize);
  }, [filteredFeedbacks, currentPage]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-3.5 w-3.5 ${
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
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return timeStr;
    }
  };

  const toggleSort = (field: 'submittedAt' | 'overallRating') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortField(field);
      setSortOrder('DESC');
    }
  };

  return (
    <FeedbackWidgetWrapper
      title="Client Submissions & Feedback History"
      subtitle="Milestone reviews, rating breakdowns, & client comment records"
      icon={<MessageSquareQuote className="h-5 w-5 text-blue-500" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={feedbacks.length === 0}
      onRefresh={onRefresh}
      updatedAt={updatedAt}
    >
      <div className="space-y-4">
        {/* Toolbar: Search, Rating Filter, & Sorting */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search feedback by client or comment..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-9 text-xs"
            />
          </div>

          {/* Rating Filter Dropdown */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-800/80 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700">
              <Filter className="h-3.5 w-3.5 text-gray-400" />
              <select
                value={ratingFilter}
                onChange={(e) => {
                  const val = e.target.value;
                  setRatingFilter(val === 'ALL' ? 'ALL' : Number(val));
                  setCurrentPage(1);
                }}
                className="bg-transparent text-xs font-semibold text-gray-700 dark:text-gray-200 focus:outline-none cursor-pointer"
              >
                {RATING_FILTER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} className="dark:bg-gray-900">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Feedback Submissions Table */}
        <div className="overflow-x-auto -mx-5 sm:mx-0">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 font-semibold uppercase tracking-wider bg-gray-50/50 dark:bg-gray-900/50">
                <th className="py-2.5 px-3">Client Contact</th>
                <th
                  className="py-2.5 px-3 cursor-pointer hover:text-gray-900 dark:hover:text-gray-100"
                  onClick={() => toggleSort('overallRating')}
                >
                  <div className="flex items-center gap-1">
                    Rating <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="py-2.5 px-3">Review Preview</th>
                <th
                  className="py-2.5 px-3 cursor-pointer hover:text-gray-900 dark:hover:text-gray-100"
                  onClick={() => toggleSort('submittedAt')}
                >
                  <div className="flex items-center gap-1">
                    Submitted Date <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {paginatedFeedbacks.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-400 font-medium">
                    No feedback reviews match the selected filters.
                  </td>
                </tr>
              ) : (
                paginatedFeedbacks.map((fb) => (
                  <tr key={fb.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors">
                    {/* Client Info */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={fb.clientName} size="sm" />
                        <div className="flex flex-col min-w-0">
                          <span className="font-semibold text-gray-900 dark:text-gray-100 truncate">
                            {fb.clientName}
                          </span>
                          <span className="text-[10px] text-gray-400 truncate">
                            {fb.clientCompany || 'Acme Corp'}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Rating Stars */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1">
                        <div className="flex items-center">{renderStars(fb.overallRating)}</div>
                        <span className="font-bold text-gray-900 dark:text-gray-100 ml-1">
                          {fb.overallRating.toFixed(1)}
                        </span>
                      </div>
                    </td>

                    {/* Comment Preview */}
                    <td className="py-3 px-3 max-w-[260px]">
                      <p className="text-gray-600 dark:text-gray-300 truncate italic">
                        "{fb.comment || 'No comment provided.'}"
                      </p>
                    </td>

                    {/* Submitted Date */}
                    <td className="py-3 px-3 text-gray-500 font-medium">
                      {formatDate(fb.submittedAt)}
                    </td>

                    {/* View Details Action */}
                    <td className="py-3 px-3 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewDetails?.(fb)}
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-xs font-semibold gap-1"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800 text-xs">
            <span className="text-gray-500">
              Showing {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredFeedbacks.length)} of {filteredFeedbacks.length} reviews
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-semibold text-gray-700 dark:text-gray-300">
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </FeedbackWidgetWrapper>
  );
}
