import { UserCheck, Building2 } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';

export interface EmptyClientsStateProps {
  onAssignClient?: () => void;
  canManage?: boolean;
}

export function EmptyClientsState({ onAssignClient, canManage = true }: EmptyClientsStateProps) {
  return (
    <div className="phm-card flex flex-col items-center justify-center p-12 text-center space-y-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-400 border border-sky-200 dark:border-sky-800 shadow-xs">
        <Building2 className="h-8 w-8" />
      </div>

      <div className="space-y-1.5 max-w-sm">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          No Clients Assigned
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Assign your first client from your organization to this project workspace to facilitate transparent delivery & feedback.
        </p>
      </div>

      {canManage && onAssignClient && (
        <div className="pt-2">
          <Button
            onClick={onAssignClient}
            className="bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-700 hover:to-sky-600 text-white shadow-md shadow-sky-500/20"
            leftIcon={<UserCheck className="h-4 w-4" />}
          >
            Assign Client
          </Button>
        </div>
      )}
    </div>
  );
}
