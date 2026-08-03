import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderKanban,
  MoreVertical,
  Calendar,
  ExternalLink,
  Edit,
  Archive,
  Trash2,
  HeartPulse,
} from 'lucide-react';
import { Project } from '@/features/projects/types';
import { Badge } from '@/shared/components/ui/Badge';
import {
  formatDate,
  getHealthScoreColor,
  getPriorityBadgeVariant,
  getStatusBadgeVariant,
} from '@/features/projects/utils';
import { ROUTES } from '@/shared/constants/routes.constants';

export interface ProjectCardProps {
  project: Project;
  onArchive?: (id: string | number) => void;
  onDelete?: (id: string | number) => void;
}

export function ProjectCard({ project, onArchive, onDelete }: ProjectCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const statusVariant = getStatusBadgeVariant(project.status);
  const priorityVariant = getPriorityBadgeVariant(project.priority);
  const healthMeta = getHealthScoreColor(project.healthScore);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="phm-card-interactive flex flex-col justify-between p-5 space-y-4">
      {/* Top Bar: Icon, Title, Action Menu */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl font-bold text-white shadow-xs shrink-0"
            style={{ backgroundColor: project.color || '#4F46E5' }}
          >
            {project.projectKey ? (
              <span className="text-xs tracking-wider">{project.projectKey.slice(0, 3).toUpperCase()}</span>
            ) : (
              <FolderKanban className="h-5 w-5" />
            )}
          </div>

          <div className="min-w-0">
            <Link
              to={ROUTES.PROTECTED.PROJECT_DETAILS(project.id)}
              className="text-base font-bold text-gray-900 dark:text-gray-100 hover:text-brand-600 dark:hover:text-brand-400 truncate block transition-colors"
            >
              {project.name}
            </Link>
            {project.projectKey && (
              <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                KEY: {project.projectKey}
              </span>
            )}
          </div>
        </div>

        {/* Dropdown Action Menu */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
            aria-label="Project actions menu"
          >
            <MoreVertical className="h-4 w-4" />
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 mt-1 w-44 z-20 rounded-xl border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-800 dark:bg-gray-900 animate-in fade-in zoom-in-95 duration-100">
              <Link
                to={ROUTES.PROTECTED.PROJECT_DETAILS(project.id)}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View Workspace
              </Link>
              <Link
                to={ROUTES.PROTECTED.PROJECT_EDIT(project.id)}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
              >
                <Edit className="h-3.5 w-3.5" />
                Edit Project
              </Link>
              {onArchive && project.status !== 'ARCHIVED' && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onArchive(project.id);
                  }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-xs font-medium text-amber-600 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-950/30 transition-colors"
                >
                  <Archive className="h-3.5 w-3.5" />
                  Archive Project
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onDelete(project.id);
                  }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete Project
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 min-h-8">
        {project.description || 'No project description provided.'}
      </p>

      {/* Badges & Health Score */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-1.5">
          <Badge variant={statusVariant}>{project.status}</Badge>
          <Badge variant={priorityVariant}>{project.priority}</Badge>
        </div>

        {/* Health Score Pill Placeholder */}
        <div
          className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 border text-[11px] font-semibold ${healthMeta.bg} ${healthMeta.text} ${healthMeta.border}`}
          title="Health Score Card Placeholder"
        >
          <HeartPulse className="h-3 w-3" />
          <span>{project.healthScore !== undefined ? `${project.healthScore}%` : 'Health: N/A'}</span>
        </div>
      </div>

      {/* Footer: Date */}
      <div className="flex items-center justify-between text-[11px] text-gray-400 dark:text-gray-500 pt-1">
        <div className="flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          <span>Created {formatDate(project.createdAt)}</span>
        </div>
        <Link
          to={ROUTES.PROTECTED.PROJECT_DETAILS(project.id)}
          className="font-semibold text-brand-600 dark:text-brand-400 hover:underline"
        >
          Open &rarr;
        </Link>
      </div>
    </div>
  );
}
