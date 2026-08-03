import { CalendarClock } from 'lucide-react';
import { OverviewWidgetWrapper } from '../OverviewWidgetWrapper';
import { ProjectDeadlinesData } from '../../../types/overview.types';
import { formatDate } from '../../../utils';
import { Badge } from '@/shared/components/ui/Badge';
import { Avatar } from '@/shared/components/ui/Avatar';

export interface UpcomingDeadlinesWidgetProps {
  data?: ProjectDeadlinesData;
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
}

export function UpcomingDeadlinesWidget({
  data,
  isLoading,
  isError,
  onRefresh,
}: UpcomingDeadlinesWidgetProps) {
  const renderPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'CRITICAL':
        return <Badge variant="danger" size="sm">Critical</Badge>;
      case 'HIGH':
        return <Badge variant="warning" size="sm">High</Badge>;
      case 'MEDIUM':
        return <Badge variant="info" size="sm">Medium</Badge>;
      default:
        return <Badge variant="neutral" size="sm">Low</Badge>;
    }
  };

  const renderStatusBadge = (status: string) => {
    switch (status) {
      case 'OVERDUE':
        return <Badge variant="danger" size="sm">Overdue</Badge>;
      case 'IN_PROGRESS':
        return <Badge variant="brand" size="sm">In Progress</Badge>;
      case 'IN_REVIEW':
        return <Badge variant="warning" size="sm">In Review</Badge>;
      default:
        return <Badge variant="neutral" size="sm">To Do</Badge>;
    }
  };

  const deadlines = data?.deadlines || [];

  return (
    <OverviewWidgetWrapper
      title="Upcoming Deadlines & Milestones"
      subtitle="Sprint deliverables, due dates, & task status"
      icon={<CalendarClock className="h-5 w-5 text-amber-500" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={!data || deadlines.length === 0}
      emptyTitle="No upcoming deadlines"
      emptyDescription="Milestones and upcoming tasks will be listed here."
      onRefresh={onRefresh}
      updatedAt={data?.updatedAt}
    >
      {deadlines.length > 0 && (
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 font-semibold uppercase tracking-wider bg-gray-50/50 dark:bg-gray-900/50">
                <th className="py-2.5 px-3">Task Deliverable</th>
                <th className="py-2.5 px-3">Due Date</th>
                <th className="py-2.5 px-3">Priority</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Assignee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {deadlines.map((dl) => (
                <tr key={dl.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors">
                  <td className="py-2.5 px-3 font-semibold text-gray-900 dark:text-gray-100 max-w-[220px] truncate">
                    {dl.taskTitle}
                  </td>
                  <td className="py-2.5 px-3 text-gray-600 dark:text-gray-400 font-medium">
                    {formatDate(dl.dueDate)}
                  </td>
                  <td className="py-2.5 px-3">{renderPriorityBadge(dl.priority)}</td>
                  <td className="py-2.5 px-3">{renderStatusBadge(dl.status)}</td>
                  <td className="py-2.5 px-3 text-right">
                    {dl.assignee ? (
                      <div className="inline-flex items-center gap-1.5">
                        <Avatar name={dl.assignee.name} size="sm" />
                        <span className="text-gray-700 dark:text-gray-300 font-medium truncate max-w-[100px]">
                          {dl.assignee.name}
                        </span>
                      </div>
                    ) : (
                      <span className="text-gray-400 font-normal">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </OverviewWidgetWrapper>
  );
}
