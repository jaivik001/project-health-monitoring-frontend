import { Link } from 'react-router-dom';
import { LayoutGrid, ExternalLink, Briefcase } from 'lucide-react';
import { WidgetWrapper } from '../components/WidgetWrapper';
import { useRecentProjectsQuery } from '../hooks/useRecentProjectsQuery';
import { BaseWidgetProps, HealthStatusType, RiskStatusType, ProjectStatusType } from '../types/dashboard.types';
import { ROUTES } from '@/shared/constants/routes.constants';
import { Badge } from '@/shared/components/ui/Badge';
import { Avatar } from '@/shared/components/ui/Avatar';

export function RecentProjectsWidget({ className, onRefresh }: BaseWidgetProps) {
  const { data, isLoading, isError, refetch, isRefetching } = useRecentProjectsQuery();

  const handleRefresh = () => {
    refetch();
    if (onRefresh) onRefresh();
  };

  const renderHealthBadge = (status: HealthStatusType) => {
    switch (status) {
      case 'GOOD':
        return <span className="phm-badge-good">Good</span>;
      case 'WARNING':
        return <span className="phm-badge-warning">Warning</span>;
      case 'DANGER':
        return <span className="phm-badge-danger">Critical</span>;
      default:
        return <span className="phm-badge-neutral">Neutral</span>;
    }
  };

  const renderRiskBadge = (risk: RiskStatusType) => {
    switch (risk) {
      case 'CRITICAL':
        return <Badge variant="danger">Critical Risk</Badge>;
      case 'HIGH':
        return <Badge variant="warning">High Risk</Badge>;
      case 'MEDIUM':
        return <Badge variant="info">Medium Risk</Badge>;
      default:
        return <Badge variant="success">Low Risk</Badge>;
    }
  };

  const renderStatusBadge = (status: ProjectStatusType) => {
    switch (status) {
      case 'ACTIVE':
        return <Badge variant="success">Active</Badge>;
      case 'COMPLETED':
        return <Badge variant="info">Completed</Badge>;
      case 'ON_HOLD':
        return <Badge variant="warning">On-Hold</Badge>;
      default:
        return <Badge variant="neutral">Archived</Badge>;
    }
  };

  const formatTimeAgo = (timeStr: string) => {
    try {
      const diffMs = Date.now() - new Date(timeStr).getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 60) return `${diffMins}m ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      return `${Math.floor(diffHours / 24)}d ago`;
    } catch {
      return timeStr;
    }
  };

  return (
    <WidgetWrapper
      title="Recent Projects Status Matrix"
      subtitle="Overview of project health, risk indicators, & active sync metadata"
      icon={<LayoutGrid className="h-5 w-5" />}
      isLoading={isLoading}
      isRefreshing={isRefetching}
      isError={isError}
      isEmpty={!data || data.projects.length === 0}
      emptyTitle="No projects available"
      emptyDescription="Create your first project to monitor health metrics and status."
      onRefresh={handleRefresh}
      updatedAt={data?.updatedAt}
      className={className}
    >
      {data && (
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider bg-gray-50/50 dark:bg-gray-900/50">
                <th className="py-3 px-3">Project</th>
                <th className="py-3 px-3">Health Score</th>
                <th className="py-3 px-3">Risk Level</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Members</th>
                <th className="py-3 px-3">Clients</th>
                <th className="py-3 px-3">Last Sync</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {data.projects.map((proj) => (
                <tr key={proj.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors">
                  {/* Project Name & Key */}
                  <td className="py-3 px-3">
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{proj.name}</span>
                      <span className="text-[11px] font-mono text-gray-400">KEY: {proj.key}</span>
                    </div>
                  </td>

                  {/* Health Badge */}
                  <td className="py-3 px-3">{renderHealthBadge(proj.healthStatus)}</td>

                  {/* Risk Badge */}
                  <td className="py-3 px-3">{renderRiskBadge(proj.riskStatus)}</td>

                  {/* Status Badge */}
                  <td className="py-3 px-3">{renderStatusBadge(proj.status)}</td>

                  {/* Members */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1">
                      <div className="flex -space-x-1.5 overflow-hidden">
                        {proj.members.slice(0, 3).map((m) => (
                          <Avatar key={m.id} name={m.name} size="sm" className="ring-1 ring-white dark:ring-gray-900" />
                        ))}
                      </div>
                      <span className="text-gray-500 text-[11px] font-medium ml-1">
                        ({proj.membersCount})
                      </span>
                    </div>
                  </td>

                  {/* Clients */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1 text-gray-700 dark:text-gray-300 font-medium">
                      <Briefcase className="h-3.5 w-3.5 text-gray-400" />
                      <span>{proj.clientsCount}</span>
                    </div>
                  </td>

                  {/* Last Sync */}
                  <td className="py-3 px-3 text-gray-500 dark:text-gray-400">{formatTimeAgo(proj.lastSyncAt)}</td>

                  {/* Actions */}
                  <td className="py-3 px-3 text-right">
                    <Link
                      to={ROUTES.PROTECTED.PROJECT_DETAILS(proj.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300 hover:underline"
                    >
                      Workspace
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </WidgetWrapper>
  );
}
