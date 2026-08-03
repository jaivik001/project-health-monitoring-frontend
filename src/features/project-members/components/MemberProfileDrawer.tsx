import { useEffect } from 'react';
import { X, Mail, Shield, Calendar, FolderKanban, CheckCircle2 } from 'lucide-react';
import { MemberAvatar } from './MemberAvatar';
import { RoleBadge } from './RoleBadge';
import { MemberStatusBadge } from './MemberStatusBadge';
import { ProjectMember } from '@/features/project-members/types';
import { formatMemberDate } from '@/features/project-members/utils';
import { useUserProjects } from '@/features/project-members/api';

export interface MemberProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  member: ProjectMember | null;
}

export function MemberProfileDrawer({
  isOpen,
  onClose,
  member,
}: MemberProfileDrawerProps) {
  const { data: userProjectsData, isLoading: isLoadingProjects } = useUserProjects(
    member?.userId || member?.user?.id
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !member) return null;

  const fullName =
    [member.user?.firstName, member.user?.lastName].filter(Boolean).join(' ') || 'Team Member';

  const assignedProjectsCount = userProjectsData?.total ?? 1;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-250">
          {/* Drawer Header */}
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                Team Member Profile
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors"
                aria-label="Close profile drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <MemberAvatar
                firstName={member.user?.firstName}
                lastName={member.user?.lastName}
                avatarUrl={member.user?.avatarUrl}
                size="lg"
              />
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-gray-900 dark:text-gray-100">
                  {fullName}
                </h3>
                <div className="flex items-center gap-2">
                  <RoleBadge roleName={member.projectRoleName} />
                  <MemberStatusBadge isActive={member.isActive} />
                </div>
              </div>
            </div>
          </div>

          {/* Drawer Body Details */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
            {/* Contact & Roles Box */}
            <div className="space-y-3 rounded-2xl border border-gray-200/80 bg-gray-50/60 p-4 dark:border-gray-800 dark:bg-gray-950/60">
              <div className="flex items-center gap-2.5 text-gray-700 dark:text-gray-300">
                <Mail className="h-4 w-4 text-gray-400 shrink-0" />
                <span className="font-semibold text-gray-900 dark:text-gray-100 truncate">
                  {member.user?.email || 'N/A'}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-200/60 dark:border-gray-800">
                <span className="text-gray-500">Organization Role</span>
                <span className="font-bold text-gray-900 dark:text-gray-100">
                  {member.user?.role || 'MEMBER'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-500">Project Role</span>
                <span className="font-bold text-brand-600 dark:text-brand-400">
                  {member.projectRoleName || 'Contributor'}
                </span>
              </div>
            </div>

            {/* Assignments & Work Stats */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Project Assignment Details
              </h4>

              <div className="grid grid-cols-2 gap-3">
                <div className="phm-card p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <FolderKanban className="h-4 w-4 text-brand-500" />
                    <span>Assigned Projects</span>
                  </div>
                  <div className="text-xl font-extrabold text-gray-900 dark:text-gray-100">
                    {isLoadingProjects ? '...' : assignedProjectsCount}
                  </div>
                </div>

                <div className="phm-card p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <Shield className="h-4 w-4 text-emerald-500" />
                    <span>Allocation</span>
                  </div>
                  <div className="text-xl font-extrabold text-gray-900 dark:text-gray-100">
                    {member.allocationPercentage || 100}%
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline Metadata */}
            <div className="space-y-3 rounded-2xl border border-gray-200/80 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
              <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 pb-2 dark:border-gray-800">
                Timeline & Billing
              </h4>

              <div className="flex items-center justify-between text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-gray-400" />
                  Joined Project Date:
                </span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  {formatMemberDate(member.joinedAt)}
                </span>
              </div>

              <div className="flex items-center justify-between text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  Resource Billable:
                </span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  {member.isBillable !== false ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 text-center">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
            >
              Close Drawer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
