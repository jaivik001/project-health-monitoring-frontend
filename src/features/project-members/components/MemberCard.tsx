import { MemberAvatar } from './MemberAvatar';
import { RoleBadge } from './RoleBadge';
import { MemberStatusBadge } from './MemberStatusBadge';
import { ProjectMember } from '@/features/project-members/types';
import { formatMemberDate } from '@/features/project-members/utils';
import { Calendar, Edit, Eye, Mail, UserX } from 'lucide-react';

export interface MemberCardProps {
  member: ProjectMember;
  canManage?: boolean;
  onViewProfile: (member: ProjectMember) => void;
  onEditMember?: (member: ProjectMember) => void;
  onRemoveMember?: (member: ProjectMember) => void;
}

export function MemberCard({
  member,
  canManage = true,
  onViewProfile,
  onEditMember,
  onRemoveMember,
}: MemberCardProps) {
  const fullName =
    [member.user?.firstName, member.user?.lastName].filter(Boolean).join(' ') || 'Team Member';

  return (
    <div className="phm-card-interactive flex flex-col justify-between p-5 space-y-4">
      {/* Top Header: Avatar, Name, Status */}
      <div className="flex items-start justify-between gap-3">
        <div
          onClick={() => onViewProfile(member)}
          className="flex items-center gap-3 cursor-pointer min-w-0"
        >
          <MemberAvatar
            firstName={member.user?.firstName}
            lastName={member.user?.lastName}
            avatarUrl={member.user?.avatarUrl}
            size="md"
          />

          <div className="min-w-0">
            <h4 className="font-bold text-gray-900 dark:text-gray-100 hover:text-brand-600 dark:hover:text-brand-400 truncate text-sm transition-colors">
              {fullName}
            </h4>
            {member.user?.role && (
              <span className="text-[11px] text-gray-400 dark:text-gray-500 block">
                Org: {member.user.role}
              </span>
            )}
          </div>
        </div>

        <MemberStatusBadge isActive={member.isActive} />
      </div>

      {/* Email & Details */}
      <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-3">
        <div className="flex items-center gap-2">
          <Mail className="h-3.5 w-3.5 text-gray-400 shrink-0" />
          <span className="truncate">{member.user?.email || 'N/A'}</span>
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 text-gray-400 shrink-0" />
          <span>Joined {formatMemberDate(member.joinedAt)}</span>
        </div>
      </div>

      {/* Role & Actions Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
        <RoleBadge roleName={member.projectRoleName} />

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onViewProfile(member)}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
            title="View Profile"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>

          {canManage && onEditMember && (
            <button
              type="button"
              onClick={() => onEditMember(member)}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
              title="Edit Member"
            >
              <Edit className="h-3.5 w-3.5" />
            </button>
          )}

          {canManage && onRemoveMember && (
            <button
              type="button"
              onClick={() => onRemoveMember(member)}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
              title="Remove Member"
            >
              <UserX className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
