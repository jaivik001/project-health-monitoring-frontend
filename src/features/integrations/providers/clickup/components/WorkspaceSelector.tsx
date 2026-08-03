import { Briefcase, Check } from 'lucide-react';
import { ClickUpWorkspace } from '@/features/integrations/providers/clickup/types';
import { SkeletonCard } from '@/shared/components/feedback/SkeletonCard';

export interface WorkspaceSelectorProps {
  workspaces: ClickUpWorkspace[];
  selectedWorkspaceId?: string | number | null;
  onSelectWorkspace: (workspace: ClickUpWorkspace) => void;
  isLoading?: boolean;
}

export function WorkspaceSelector({
  workspaces,
  selectedWorkspaceId,
  onSelectWorkspace,
  isLoading = false,
}: WorkspaceSelectorProps) {
  if (isLoading) {
    return <SkeletonCard />;
  }

  if (!workspaces || workspaces.length === 0) {
    return (
      <div className="phm-card p-6 text-center text-xs text-gray-500 space-y-2">
        <Briefcase className="mx-auto h-8 w-8 text-gray-400" />
        <p className="font-semibold">No ClickUp Workspaces Found</p>
        <p className="text-gray-400">Ensure your ClickUp account has active team workspaces.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Briefcase className="h-4 w-4 text-purple-600 dark:text-purple-400" />
        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">
          Step 1: Select ClickUp Workspace (Team)
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {workspaces.map((ws) => {
          const isSelected = String(ws.id) === String(selectedWorkspaceId);

          return (
            <button
              key={ws.id}
              type="button"
              onClick={() => onSelectWorkspace(ws)}
              className={`flex items-center justify-between p-4 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'border-purple-600 bg-purple-50/60 dark:border-purple-500 dark:bg-purple-950/40 ring-1 ring-purple-600'
                  : 'border-gray-200 bg-white hover:border-purple-300 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-purple-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="h-9 w-9 rounded-lg flex items-center justify-center font-bold text-white text-sm"
                  style={{ backgroundColor: ws.color || '#7B68EE' }}
                >
                  {ws.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h5 className="text-sm font-bold text-gray-900 dark:text-gray-100">
                    {ws.name}
                  </h5>
                  <span className="text-[11px] text-gray-500 dark:text-gray-400">
                    {ws.membersCount || 1} members
                  </span>
                </div>
              </div>

              {isSelected && (
                <div className="h-6 w-6 rounded-full bg-purple-600 text-white flex items-center justify-center">
                  <Check className="h-3.5 w-3.5" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
