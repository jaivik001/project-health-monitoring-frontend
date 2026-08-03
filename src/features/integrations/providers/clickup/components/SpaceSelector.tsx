import { Layers, Check, Lock } from 'lucide-react';
import { ClickUpSpace } from '@/features/integrations/providers/clickup/types';
import { SkeletonCard } from '@/shared/components/feedback/SkeletonCard';

export interface SpaceSelectorProps {
  spaces: ClickUpSpace[];
  selectedSpaceId?: string | number | null;
  onSelectSpace: (space: ClickUpSpace) => void;
  isLoading?: boolean;
}

export function SpaceSelector({
  spaces,
  selectedSpaceId,
  onSelectSpace,
  isLoading = false,
}: SpaceSelectorProps) {
  if (isLoading) {
    return <SkeletonCard />;
  }

  if (!spaces || spaces.length === 0) {
    return (
      <div className="phm-card p-6 text-center text-xs text-gray-500 space-y-1">
        <Layers className="mx-auto h-8 w-8 text-gray-400" />
        <p className="font-semibold">No Spaces Found in Workspace</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Layers className="h-4 w-4 text-purple-600 dark:text-purple-400" />
        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">
          Step 2: Select ClickUp Space
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {spaces.map((space) => {
          const isSelected = String(space.id) === String(selectedSpaceId);

          return (
            <button
              key={space.id}
              type="button"
              onClick={() => onSelectSpace(space)}
              className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'border-purple-600 bg-purple-50/60 dark:border-purple-500 dark:bg-purple-950/40 ring-1 ring-purple-600'
                  : 'border-gray-200 bg-white hover:border-purple-300 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-purple-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="h-3 w-3 rounded-full shrink-0"
                  style={{ backgroundColor: space.color || '#7B68EE' }}
                />
                <div>
                  <h5 className="text-xs font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1">
                    {space.name}
                    {space.isPrivate && <Lock className="h-3 w-3 text-amber-500" />}
                  </h5>
                </div>
              </div>

              {isSelected && (
                <div className="h-5 w-5 rounded-full bg-purple-600 text-white flex items-center justify-center">
                  <Check className="h-3 w-3" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
