import { FolderKanban, Calendar, UserCheck, ShieldCheck } from 'lucide-react';
import { Project } from '../../types';
import { Badge } from '@/shared/components/ui/Badge';
import { Avatar } from '@/shared/components/ui/Avatar';
import { formatDate, getPriorityBadgeVariant, getStatusBadgeVariant } from '../../utils';

export interface ProjectHeaderCardProps {
  project: Project;
}

export function ProjectHeaderCard({ project }: ProjectHeaderCardProps) {
  const statusVariant = getStatusBadgeVariant(project.status);
  const priorityVariant = getPriorityBadgeVariant(project.priority);

  const ownerName = project.owner?.name || project.ownerName || 'Organization Owner';
  const pmName = project.projectManager?.name || project.projectManagerName || 'Assigned PM';

  return (
    <div className="phm-card p-6 space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800 pb-4">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300 shrink-0">
            <FolderKanban className="h-7 w-7" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{project.name}</h2>
              <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-[11px] font-mono font-bold text-gray-600 dark:text-gray-300">
                KEY: {project.projectKey || project.slug?.toUpperCase() || 'PROJ'}
              </span>
            </div>
            {project.description && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-2xl leading-relaxed">
                {project.description}
              </p>
            )}
          </div>
        </div>

        {/* Status & Priority Badges */}
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant={statusVariant} size="md">
            {project.status}
          </Badge>
          <Badge variant={priorityVariant} size="md">
            {project.priority} Priority
          </Badge>
        </div>
      </div>

      {/* Attributes Metadata Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 text-xs">
        {/* Owner */}
        <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-gray-50/70 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800">
          <Avatar name={ownerName} size="sm" />
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3 text-brand-500" /> Owner
            </span>
            <span className="font-semibold text-gray-900 dark:text-gray-100 truncate">{ownerName}</span>
          </div>
        </div>

        {/* Project Manager */}
        <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-gray-50/70 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800">
          <Avatar name={pmName} size="sm" />
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
              <UserCheck className="h-3 w-3 text-emerald-500" /> Project Manager
            </span>
            <span className="font-semibold text-gray-900 dark:text-gray-100 truncate">{pmName}</span>
          </div>
        </div>

        {/* Created Date */}
        <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-gray-50/70 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800">
          <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500">
            <Calendar className="h-4 w-4" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Created Date</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {formatDate(project.createdAt)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
