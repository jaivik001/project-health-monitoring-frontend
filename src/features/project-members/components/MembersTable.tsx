import { MemberAvatar } from './MemberAvatar';
import { RoleBadge } from './RoleBadge';
import { MemberStatusBadge } from './MemberStatusBadge';
import { ProjectMember } from '@/features/project-members/types';
import { formatMemberDate } from '@/features/project-members/utils';
import { Button } from '@/shared/components/ui/Button';
import { SkeletonTable } from '@/shared/components/feedback/SkeletonCard';
import { EmptyMembersState } from './EmptyMembersState';
import { ChevronLeft, ChevronRight, Edit, Eye, UserX } from 'lucide-react';

export interface MembersTableProps {
  members: ProjectMember[];
  total: number;
  page: number;
  pageSize: number;
  isLoading?: boolean;
  canManage?: boolean;
  onPageChange: (page: number) => void;
  onViewProfile: (member: ProjectMember) => void;
  onEditMember?: (member: ProjectMember) => void;
  onRemoveMember?: (member: ProjectMember) => void;
  onAddMember?: () => void;
}

export function MembersTable({
  members,
  total,
  page,
  pageSize,
  isLoading = false,
  canManage = true,
  onPageChange,
  onViewProfile,
  onEditMember,
  onRemoveMember,
  onAddMember,
}: MembersTableProps) {
  const totalPages = Math.ceil(total / pageSize) || 1;

  if (isLoading) {
    return <SkeletonTable rows={5} />;
  }

  if (!members || members.length === 0) {
    return <EmptyMembersState onAddMember={onAddMember} canManage={canManage} />;
  }

  return (
    <div className="space-y-4">
      {/* Table Container */}
      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50/80 uppercase font-bold text-gray-500 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-400 tracking-wider">
            <tr>
              <th scope="col" className="py-3.5 px-4">
                Member
              </th>
              <th scope="col" className="py-3.5 px-4">
                Email
              </th>
              <th scope="col" className="py-3.5 px-4">
                Project Role
              </th>
              <th scope="col" className="py-3.5 px-4">
                Status
              </th>
              <th scope="col" className="py-3.5 px-4">
                Joined Date
              </th>
              <th scope="col" className="py-3.5 px-4 text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium text-gray-700 dark:text-gray-300">
            {members.map((member) => {
              const fullName =
                [member.user?.firstName, member.user?.lastName].filter(Boolean).join(' ') ||
                'Team Member';

              return (
                <tr
                  key={member.id}
                  className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors"
                >
                  {/* Avatar & Name */}
                  <td className="py-3.5 px-4">
                    <div
                      onClick={() => onViewProfile(member)}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <MemberAvatar
                        firstName={member.user?.firstName}
                        lastName={member.user?.lastName}
                        avatarUrl={member.user?.avatarUrl}
                        size="md"
                      />
                      <div className="min-w-0">
                        <span className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 truncate block text-sm transition-colors">
                          {fullName}
                        </span>
                        {member.user?.role && (
                          <span className="text-[11px] text-gray-400 dark:text-gray-500">
                            Org: {member.user.role}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-gray-600 dark:text-gray-400">
                    {member.user?.email || 'N/A'}
                  </td>

                  {/* Project Role */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <RoleBadge roleName={member.projectRoleName} />
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <MemberStatusBadge isActive={member.isActive} />
                  </td>

                  {/* Joined Date */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                    {formatMemberDate(member.joinedAt)}
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onViewProfile(member)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
                        title="View Profile Summary"
                        aria-label="View member profile"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>

                      {canManage && onEditMember && (
                        <button
                          type="button"
                          onClick={() => onEditMember(member)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
                          title="Edit Member Role / Status"
                          aria-label="Edit member"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                      )}

                      {canManage && onRemoveMember && (
                        <button
                          type="button"
                          onClick={() => onRemoveMember(member)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                          title="Remove from Project"
                          aria-label="Remove member"
                        >
                          <UserX className="h-3.5 w-3.5" />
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
          Showing <span className="font-bold text-gray-900 dark:text-gray-100">{members.length}</span> of{' '}
          <span className="font-bold text-gray-900 dark:text-gray-100">{total}</span> members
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
