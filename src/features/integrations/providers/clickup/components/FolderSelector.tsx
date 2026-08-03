import { Folder, Check } from 'lucide-react';
import { ClickUpFolder } from '@/features/integrations/providers/clickup/types';
import { SkeletonCard } from '@/shared/components/feedback/SkeletonCard';

export interface FolderSelectorProps {
  folders: ClickUpFolder[];
  selectedFolderId?: string | number | null;
  onSelectFolder: (folder: ClickUpFolder) => void;
  isLoading?: boolean;
}

export function FolderSelector({
  folders,
  selectedFolderId,
  onSelectFolder,
  isLoading = false,
}: FolderSelectorProps) {
  if (isLoading) {
    return <SkeletonCard />;
  }

  if (!folders || folders.length === 0) {
    return (
      <div className="phm-card p-6 text-center text-xs text-gray-500 space-y-1">
        <Folder className="mx-auto h-8 w-8 text-gray-400" />
        <p className="font-semibold">No Folders Found in Space</p>
        <p className="text-gray-400">Direct folderless lists inside Space will be available.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Folder className="h-4 w-4 text-purple-600 dark:text-purple-400" />
        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">
          Step 3: Select ClickUp Folder
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {folders.map((folder) => {
          const isSelected = String(folder.id) === String(selectedFolderId);

          return (
            <button
              key={folder.id}
              type="button"
              onClick={() => onSelectFolder(folder)}
              className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'border-purple-600 bg-purple-50/60 dark:border-purple-500 dark:bg-purple-950/40 ring-1 ring-purple-600'
                  : 'border-gray-200 bg-white hover:border-purple-300 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-purple-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <Folder className="h-4 w-4 text-purple-500 shrink-0" />
                <span className="text-xs font-bold text-gray-900 dark:text-gray-100 truncate">
                  {folder.name}
                </span>
              </div>

              {isSelected && (
                <div className="h-4 w-4 rounded-full bg-purple-600 text-white flex items-center justify-center">
                  <Check className="h-2.5 w-2.5" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
