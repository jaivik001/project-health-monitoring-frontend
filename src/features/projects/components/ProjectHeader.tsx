import { Link } from 'react-router-dom';
import { FolderKanban, Edit, Archive, ArrowLeft } from 'lucide-react';
import { Project } from '@/features/projects/types';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';
import { getPriorityBadgeVariant, getStatusBadgeVariant } from '@/features/projects/utils';
import { ROUTES } from '@/shared/constants/routes.constants';

export interface ProjectHeaderProps {
  project: Project;
  onArchive?: (id: string | number) => void;
}

export function ProjectHeader({ project, onArchive }: ProjectHeaderProps) {
  const statusVariant = getStatusBadgeVariant(project.status);
  const priorityVariant = getPriorityBadgeVariant(project.priority);

  return (
    <div className="space-y-4">
      {/* Back Link */}
      <Link
        to={ROUTES.PROTECTED.PROJECTS}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400 transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Projects List
      </Link>

      {/* Main Banner Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <div className="flex items-center gap-4">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl font-bold text-white shadow-md shrink-0 text-base"
            style={{ backgroundColor: project.color || '#4F46E5' }}
          >
            {project.projectKey ? (
              project.projectKey.slice(0, 3).toUpperCase()
            ) : (
              <FolderKanban className="h-7 w-7" />
            )}
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight">
                {project.name}
              </h1>
              <Badge variant={statusVariant}>{project.status}</Badge>
              <Badge variant={priorityVariant}>{project.priority}</Badge>
            </div>

            {project.projectKey && (
              <p className="text-xs font-mono text-gray-400 dark:text-gray-500">
                Key: <span className="font-semibold text-gray-700 dark:text-gray-300">{project.projectKey}</span>
              </p>
            )}
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Link to={ROUTES.PROTECTED.PROJECT_EDIT(project.id)}>
            <Button variant="outline" size="sm" leftIcon={<Edit className="h-3.5 w-3.5" />}>
              Edit Project
            </Button>
          </Link>

          {onArchive && project.status !== 'ARCHIVED' && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onArchive(project.id)}
              leftIcon={<Archive className="h-3.5 w-3.5 text-amber-500" />}
            >
              Archive
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
