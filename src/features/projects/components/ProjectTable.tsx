import { Link } from 'react-router-dom';
import {
  ExternalLink,
  Edit,
  Archive,
  Trash2,
  HeartPulse,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
} from 'lucide-react';
import { Project } from '@/features/projects/types';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';
import { SkeletonTable } from '@/shared/components/feedback/SkeletonCard';
import { EmptyState } from '@/shared/components/feedback/EmptyState';
import {
  formatDate,
  getHealthScoreColor,
  getPriorityBadgeVariant,
  getStatusBadgeVariant,
} from '@/features/projects/utils';
import { ROUTES } from '@/shared/constants/routes.constants';

export interface ProjectTableProps {
  projects: Project[];
  total: number;
  page: number;
  pageSize: number;
  isLoading?: boolean;
  onPageChange: (page: number) => void;
  onArchive?: (id: string | number) => void;
  onDelete?: (id: string | number) => void;
}

export function ProjectTable({
  projects,
  total,
  page,
  pageSize,
  isLoading = false,
  onPageChange,
  onArchive,
  onDelete,
}: ProjectTableProps) {
  const totalPages = Math.ceil(total / pageSize) || 1;

  if (isLoading) {
    return <SkeletonTable rows={5} />;
  }

  if (!projects || projects.length === 0) {
    return (
      <EmptyState
        icon={<FolderKanban className="h-10 w-10 text-gray-400" />}
        title="No Projects Found"
        description="No projects match your current filter criteria. Create a project to get started."
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Table Overflow Container */}
      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50/80 uppercase font-bold text-gray-500 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-400 tracking-wider">
            <tr>
              <th scope="col" className="py-3.5 px-4">
                Project Name
              </th>
              <th scope="col" className="py-3.5 px-4">
                Status
              </th>
              <th scope="col" className="py-3.5 px-4">
                Priority
              </th>
              <th scope="col" className="py-3.5 px-4">
                Health Score
              </th>
              <th scope="col" className="py-3.5 px-4">
                Created Date
              </th>
              <th scope="col" className="py-3.5 px-4 text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium text-gray-700 dark:text-gray-300">
            {projects.map((project: Project) => {
              const statusVariant = getStatusBadgeVariant(project.status);
              const priorityVariant = getPriorityBadgeVariant(project.priority);
              const healthMeta = getHealthScoreColor(project.healthScore);

              return (
                <tr
                  key={project.id}
                  className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors"
                >
                  {/* Project Name & Color Icon */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-lg font-bold text-white shadow-2xs text-xs shrink-0"
                        style={{ backgroundColor: project.color || '#4F46E5' }}
                      >
                        {project.projectKey ? (
                          project.projectKey.slice(0, 3).toUpperCase()
                        ) : (
                          <FolderKanban className="h-4 w-4" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <Link
                          to={ROUTES.PROTECTED.PROJECT_DETAILS(project.id)}
                          className="font-bold text-gray-900 dark:text-gray-100 hover:text-brand-600 dark:hover:text-brand-400 truncate block text-sm transition-colors"
                        >
                          {project.name}
                        </Link>
                        {project.projectKey && (
                          <span className="text-[11px] font-mono text-gray-400 dark:text-gray-500">
                            {project.projectKey}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <Badge variant={statusVariant}>{project.status}</Badge>
                  </td>

                  {/* Priority */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <Badge variant={priorityVariant}>{project.priority}</Badge>
                  </td>

                  {/* Health Score Placeholder */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 border text-xs font-semibold ${healthMeta.bg} ${healthMeta.text} ${healthMeta.border}`}
                    >
                      <HeartPulse className="h-3 w-3 shrink-0" />
                      <span>{project.healthScore !== undefined ? `${project.healthScore}%` : 'Health: N/A'}</span>
                    </div>
                  </td>

                  {/* Created Date */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                    {formatDate(project.createdAt)}
                  </td>

                  {/* Action Buttons */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        to={ROUTES.PROTECTED.PROJECT_DETAILS(project.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
                        title="View Workspace"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>

                      <Link
                        to={ROUTES.PROTECTED.PROJECT_EDIT(project.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
                        title="Edit Project"
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </Link>

                      {onArchive && project.status !== 'ARCHIVED' && (
                        <button
                          type="button"
                          onClick={() => onArchive(project.id)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30 transition-colors"
                          title="Archive Project"
                        >
                          <Archive className="h-3.5 w-3.5" />
                        </button>
                      )}

                      {onDelete && (
                        <button
                          type="button"
                          onClick={() => onDelete(project.id)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                          title="Delete Project"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 dark:text-gray-400 pt-2">
        <div>
          Showing <span className="font-bold text-gray-900 dark:text-gray-100">{projects.length}</span> of{' '}
          <span className="font-bold text-gray-900 dark:text-gray-100">{total}</span> projects
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            leftIcon={<ChevronLeft className="h-4 w-4" />}
          >
            Previous
          </Button>

          <span className="px-2 font-medium">
            Page {page} of {totalPages}
          </span>

          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            rightIcon={<ChevronRight className="h-4 w-4" />}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
