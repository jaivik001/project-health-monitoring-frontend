import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../lib/cn';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems?: number;
  pageSize?: number;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  pageSize,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row items-center justify-between gap-4 py-3 text-sm text-gray-600 dark:text-gray-400',
        className
      )}
    >
      <div>
        {totalItems !== undefined && pageSize !== undefined ? (
          <span>
            Showing <span className="font-semibold text-gray-900 dark:text-gray-100">{(currentPage - 1) * pageSize + 1}</span> to{' '}
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {Math.min(currentPage * pageSize, totalItems)}
            </span>{' '}
            of <span className="font-semibold text-gray-900 dark:text-gray-100">{totalItems}</span> results
          </span>
        ) : (
          <span>
            Page <span className="font-semibold text-gray-900 dark:text-gray-100">{currentPage}</span> of{' '}
            <span className="font-semibold text-gray-900 dark:text-gray-100">{totalPages}</span>
          </span>
        )}
      </div>

      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          leftIcon={<ChevronLeft className="h-4 w-4" />}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          rightIcon={<ChevronRight className="h-4 w-4" />}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
