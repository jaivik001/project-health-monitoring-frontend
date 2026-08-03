import { ClickUpResourceMapping } from '@/features/integrations/providers/clickup/types';
import { formatClickUpDate } from '@/features/integrations/providers/clickup/utils';
import { Button } from '@/shared/components/ui/Button';
import { Badge } from '@/shared/components/ui/Badge';
import { SkeletonTable } from '@/shared/components/feedback/SkeletonCard';
import { ListTodo, Link2, Unlink } from 'lucide-react';

export interface ResourceMappingTableProps {
  mappings: ClickUpResourceMapping[];
  isLoading?: boolean;
  canManage?: boolean;
  onMapList?: () => void;
  onUnmapList?: (mapping: ClickUpResourceMapping) => void;
}

export function ResourceMappingTable({
  mappings,
  isLoading = false,
  canManage = true,
  onMapList,
  onUnmapList,
}: ResourceMappingTableProps) {
  if (isLoading) {
    return <SkeletonTable rows={4} />;
  }

  if (!mappings || mappings.length === 0) {
    return (
      <div className="phm-card p-12 text-center space-y-4">
        <ListTodo className="mx-auto h-10 w-10 text-gray-400" />
        <div className="space-y-1 max-w-sm mx-auto">
          <h4 className="text-base font-bold text-gray-900 dark:text-gray-100">
            No ClickUp Lists Mapped
          </h4>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Map a ClickUp task list to track task completion status and sprint deliverables.
          </p>
        </div>

        {canManage && onMapList && (
          <div>
            <Button
              onClick={onMapList}
              size="sm"
              className="bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20"
              leftIcon={<Link2 className="h-4 w-4" />}
            >
              Map ClickUp List
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-base font-bold text-gray-900 dark:text-gray-100">
          Mapped ClickUp Lists & Task Resources
        </h4>

        {canManage && onMapList && (
          <Button
            onClick={onMapList}
            size="sm"
            className="bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20"
            leftIcon={<Link2 className="h-4 w-4" />}
          >
            Map List
          </Button>
        )}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50/80 uppercase font-bold text-gray-500 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-400 tracking-wider">
            <tr>
              <th scope="col" className="py-3.5 px-4">
                List Name
              </th>
              <th scope="col" className="py-3.5 px-4">
                Hierarchy Location
              </th>
              <th scope="col" className="py-3.5 px-4">
                Task Count
              </th>
              <th scope="col" className="py-3.5 px-4">
                Status
              </th>
              <th scope="col" className="py-3.5 px-4 text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium text-gray-700 dark:text-gray-300">
            {mappings.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors">
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2.5">
                    <ListTodo className="h-4 w-4 text-purple-600 shrink-0" />
                    <div>
                      <span className="font-bold text-gray-900 dark:text-gray-100 text-sm block">
                        {item.listName || item.name}
                      </span>
                      <span className="text-[11px] text-gray-400">
                        Last sync: {formatClickUpDate(item.lastSyncAt)}
                      </span>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">
                  {item.workspaceName || 'Workspace'} / {item.spaceName || 'Space'} / {item.folderName || 'Folder'}
                </td>

                <td className="py-3.5 px-4 whitespace-nowrap font-semibold text-gray-900 dark:text-gray-100">
                  {item.taskCount || 0} tasks
                </td>

                <td className="py-3.5 px-4 whitespace-nowrap">
                  {item.isMapped ? (
                    <Badge variant="success">Mapped</Badge>
                  ) : (
                    <Badge variant="neutral">Unmapped</Badge>
                  )}
                </td>

                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                  {canManage && onUnmapList && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onUnmapList(item)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                      leftIcon={<Unlink className="h-3.5 w-3.5" />}
                    >
                      Unmap
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
