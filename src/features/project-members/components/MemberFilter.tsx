import { LayoutGrid, List as ListIcon, RotateCcw } from 'lucide-react';
import { Select } from '@/shared/components/ui/Select';
import { Button } from '@/shared/components/ui/Button';
import { MEMBER_STATUS_OPTIONS } from '@/features/project-members/constants';
import { ProjectRoleOption } from '@/features/project-members/types';

export interface MemberFilterProps {
  roleFilter: string;
  onRoleFilterChange: (roleId: string) => void;
  statusFilter: 'ACTIVE' | 'INACTIVE' | 'ALL';
  onStatusFilterChange: (status: 'ACTIVE' | 'INACTIVE' | 'ALL') => void;
  roles: ProjectRoleOption[];
  viewMode: 'table' | 'card';
  onViewModeChange: (mode: 'table' | 'card') => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

export function MemberFilter({
  roleFilter,
  onRoleFilterChange,
  statusFilter,
  onStatusFilterChange,
  roles,
  viewMode,
  onViewModeChange,
  onReset,
  hasActiveFilters,
}: MemberFilterProps) {
  const roleOptions = [
    { label: 'All Roles', value: 'ALL' },
    ...roles.map((r) => ({ label: r.name, value: String(r.id) })),
  ];

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
      {/* Role & Status Filter Selects */}
      <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="w-full sm:w-44">
          <Select
            options={roleOptions}
            value={roleFilter}
            onChange={(e) => onRoleFilterChange(e.target.value)}
          />
        </div>

        <div className="w-full sm:w-40">
          <Select
            options={MEMBER_STATUS_OPTIONS}
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value as 'ACTIVE' | 'INACTIVE' | 'ALL')}
          />
        </div>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            className="text-gray-500 hover:text-gray-800 dark:text-gray-400"
          >
            Reset
          </Button>
        )}
      </div>

      {/* View Mode Toggle Button Group */}
      <div className="flex items-center gap-1 self-end sm:self-auto rounded-xl border border-gray-200 bg-gray-50 p-1 dark:border-gray-800 dark:bg-gray-950 shrink-0">
        <button
          type="button"
          onClick={() => onViewModeChange('table')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
            viewMode === 'table'
              ? 'bg-white text-brand-600 shadow-2xs dark:bg-gray-800 dark:text-brand-400'
              : 'text-gray-500 hover:text-gray-800 dark:text-gray-400'
          }`}
          aria-label="Table view"
        >
          <ListIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Table</span>
        </button>

        <button
          type="button"
          onClick={() => onViewModeChange('card')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
            viewMode === 'card'
              ? 'bg-white text-brand-600 shadow-2xs dark:bg-gray-800 dark:text-brand-400'
              : 'text-gray-500 hover:text-gray-800 dark:text-gray-400'
          }`}
          aria-label="Card view"
        >
          <LayoutGrid className="h-4 w-4" />
          <span className="hidden sm:inline">Cards</span>
        </button>
      </div>
    </div>
  );
}
