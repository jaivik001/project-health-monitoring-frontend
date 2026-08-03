import { useState, ReactNode } from 'react';
import { RefreshCw, Maximize2, Minimize2, AlertCircle, Inbox } from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/components/ui/Button';

export interface WidgetWrapperProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  headerAction?: ReactNode;
  isLoading?: boolean;
  isRefreshing?: boolean;
  isError?: boolean;
  errorMessage?: string;
  isEmpty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  onRefresh?: () => void;
  updatedAt?: string;
  className?: string;
  children: ReactNode;
}

export function WidgetWrapper({
  title,
  subtitle,
  icon,
  headerAction,
  isLoading = false,
  isRefreshing = false,
  isError = false,
  errorMessage = 'Failed to load widget data. Please try again.',
  isEmpty = false,
  emptyTitle = 'No data available',
  emptyDescription = 'There is currently no data to display for this metric.',
  emptyAction,
  onRefresh,
  updatedAt,
  className,
  children,
}: WidgetWrapperProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  const formatLastUpdated = (timeStr?: string) => {
    if (!timeStr) return null;
    try {
      const date = new Date(timeStr);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return null;
    }
  };

  const lastUpdatedTime = formatLastUpdated(updatedAt);

  return (
    <div
      className={cn(
        'phm-card flex flex-col justify-between overflow-hidden transition-all duration-200',
        isExpanded && 'fixed inset-4 z-50 overflow-y-auto bg-white p-6 shadow-2xl dark:bg-gray-900 border-2 border-brand-500',
        className
      )}
    >
      {/* Widget Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-3 dark:border-gray-800">
        <div className="flex items-center gap-2.5 min-w-0">
          {icon && <div className="text-brand-600 dark:text-brand-400 shrink-0">{icon}</div>}
          <div className="truncate">
            <h3 className="phm-heading-3 text-base truncate font-semibold text-gray-900 dark:text-gray-100">
              {title}
            </h3>
            {subtitle && <p className="phm-subtitle text-xs text-gray-500 dark:text-gray-400 truncate">{subtitle}</p>}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          {headerAction}

          {lastUpdatedTime && !isLoading && !isError && (
            <span className="hidden sm:inline-block text-[11px] text-gray-400 dark:text-gray-500 mr-1">
              Updated {lastUpdatedTime}
            </span>
          )}

          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              disabled={isLoading || isRefreshing}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800 dark:hover:text-gray-200 transition-colors disabled:opacity-50"
              title="Refresh widget"
            >
              <RefreshCw className={cn('h-4 w-4', (isLoading || isRefreshing) && 'animate-spin text-brand-600')} />
            </button>
          )}

          <button
            type="button"
            onClick={toggleExpand}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800 dark:hover:text-gray-200 transition-colors"
            title={isExpanded ? 'Collapse widget' : 'Expand widget'}
          >
            {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Widget Body Content */}
      <div className="pt-4 flex-1 flex flex-col min-h-0">
        {isLoading ? (
          <div className="flex flex-col gap-3 py-6 animate-pulse">
            <div className="h-4 w-1/3 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="h-28 w-full rounded-lg bg-gray-100 dark:bg-gray-800/60" />
            <div className="flex gap-2">
              <div className="h-3 w-1/4 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-3 w-1/4 rounded bg-gray-200 dark:bg-gray-800" />
            </div>
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-8 text-center px-4 rounded-lg bg-red-50/50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 my-2">
            <AlertCircle className="h-8 w-8 text-red-500 mb-2 shrink-0" />
            <p className="text-sm font-medium text-red-900 dark:text-red-300">{errorMessage}</p>
            {onRefresh && (
              <Button
                variant="outline"
                size="sm"
                onClick={onRefresh}
                className="mt-3 border-red-200 text-red-700 hover:bg-red-100 dark:border-red-800 dark:text-red-400"
              >
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                Retry
              </Button>
            )}
          </div>
        ) : isEmpty ? (
          <div className="flex flex-col items-center justify-center py-10 text-center px-4 rounded-lg bg-gray-50 dark:bg-gray-800/40 my-2">
            <Inbox className="h-8 w-8 text-gray-400 mb-2 shrink-0" />
            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">{emptyTitle}</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-xs">{emptyDescription}</p>
            {emptyAction && <div className="mt-3">{emptyAction}</div>}
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
