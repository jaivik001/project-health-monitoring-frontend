import { Users, UserPlus } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';

export interface EmptyMembersStateProps {
  onAddMember?: () => void;
  canManage?: boolean;
}

export function EmptyMembersState({ onAddMember, canManage = true }: EmptyMembersStateProps) {
  return (
    <div className="phm-card flex flex-col items-center justify-center p-12 text-center space-y-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400 border border-brand-200 dark:border-brand-800 shadow-xs">
        <Users className="h-8 w-8" />
      </div>

      <div className="space-y-1.5 max-w-sm">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          No Members Added
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Invite your first team member from your organization to start collaborating on this project.
        </p>
      </div>

      {canManage && onAddMember && (
        <div className="pt-2">
          <Button
            onClick={onAddMember}
            className="bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white shadow-md shadow-brand-500/20"
            leftIcon={<UserPlus className="h-4 w-4" />}
          >
            Add Team Member
          </Button>
        </div>
      )}
    </div>
  );
}
