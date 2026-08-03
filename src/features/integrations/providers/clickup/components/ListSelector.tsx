import { ListTodo, Check } from 'lucide-react';
import { ClickUpList } from '@/features/integrations/providers/clickup/types';
import { SkeletonCard } from '@/shared/components/feedback/SkeletonCard';

export interface ListSelectorProps {
  lists: ClickUpList[];
  selectedListId?: string | number | null;
  onSelectList: (list: ClickUpList) => void;
  isLoading?: boolean;
}

export function ListSelector({
  lists,
  selectedListId,
  onSelectList,
  isLoading = false,
}: ListSelectorProps) {
  if (isLoading) {
    return <SkeletonCard />;
  }

  if (!lists || lists.length === 0) {
    return (
      <div className="phm-card p-6 text-center text-xs text-gray-500 space-y-1">
        <ListTodo className="mx-auto h-8 w-8 text-gray-400" />
        <p className="font-semibold">No Lists Found</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <ListTodo className="h-4 w-4 text-purple-600 dark:text-purple-400" />
        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">
          Step 4: Select ClickUp List to Map
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {lists.map((list) => {
          const isSelected = String(list.id) === String(selectedListId);

          return (
            <button
              key={list.id}
              type="button"
              onClick={() => onSelectList(list)}
              className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'border-purple-600 bg-purple-50/60 dark:border-purple-500 dark:bg-purple-950/40 ring-1 ring-purple-600'
                  : 'border-gray-200 bg-white hover:border-purple-300 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-purple-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <ListTodo className="h-4 w-4 text-purple-600 shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-gray-900 dark:text-gray-100">
                    {list.name}
                  </h5>
                  <span className="text-[11px] text-gray-500 dark:text-gray-400">
                    {list.taskCount || 0} tasks
                  </span>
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
