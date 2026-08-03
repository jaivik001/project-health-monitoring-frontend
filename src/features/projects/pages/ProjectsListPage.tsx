import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderKanban,
  Plus,
  Search,
  LayoutGrid,
  List as ListIcon,
  RotateCcw,
} from 'lucide-react';
import { PageContainer } from '@/shared/components/layout/PageContainer';
import { PageHeader } from '@/shared/components/layout/PageHeader';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Select } from '@/shared/components/ui/Select';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { ProjectTable } from '@/features/projects/components/ProjectTable';
import { useProjects, useArchiveProject, useDeleteProject } from '@/features/projects/api';
import { useProjectStore } from '@/features/projects/store';
import { PROJECT_PRIORITIES, PROJECT_STATUSES } from '@/features/projects/constants';
import { Project, ProjectPriority, ProjectStatus } from '@/features/projects/types';
import { ROUTES } from '@/shared/constants/routes.constants';

export function ProjectsListPage() {
  const {
    viewMode,
    setViewMode,
    searchKeyword,
    setSearchKeyword,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    page,
    setPage,
    pageSize,
    resetFilters,
  } = useProjectStore();

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | number | null>(null);

  const { data, isLoading } = useProjects({
    keyword: searchKeyword,
    status: statusFilter,
    priority: priorityFilter,
    page,
    limit: pageSize,
  });

  const archiveMutation = useArchiveProject();
  const deleteMutation = useDeleteProject();

  const projects = data?.projects || [];
  const total = data?.total || 0;

  const handleArchive = (id: string | number) => {
    archiveMutation.mutate(id);
  };

  const handleDelete = (id: string | number) => {
    setConfirmDeleteId(id);
  };

  const confirmDelete = () => {
    if (confirmDeleteId) {
      deleteMutation.mutate(confirmDeleteId, {
        onSuccess: () => setConfirmDeleteId(null),
      });
    }
  };

  return (
    <PageContainer maxWidth="full" className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Project Workspaces"
        description="Monitor health scorecards, track delivery status, and manage active enterprise projects."
        actions={
          <Link to={ROUTES.PROTECTED.PROJECT_CREATE}>
            <Button
              className="bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white shadow-md shadow-brand-500/20"
              leftIcon={<Plus className="h-4 w-4" />}
            >
              Create Project
            </Button>
          </Link>
        }
      />

      {/* Filter & View Mode Controls Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        {/* Left: Search & Filter Selects */}
        <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="w-full sm:w-64">
            <Input
              placeholder="Search projects..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              leftIcon={<Search className="h-4 w-4 text-gray-400" />}
            />
          </div>

          <div className="w-full sm:w-40">
            <Select
              options={[{ label: 'All Statuses', value: 'ALL' }, ...PROJECT_STATUSES]}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | 'ALL')}
            />
          </div>

          <div className="w-full sm:w-40">
            <Select
              options={[{ label: 'All Priorities', value: 'ALL' }, ...PROJECT_PRIORITIES]}
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as ProjectPriority | 'ALL')}
            />
          </div>

          {(searchKeyword || statusFilter !== 'ALL' || priorityFilter !== 'ALL') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              className="text-gray-500 hover:text-gray-800 dark:text-gray-400"
            >
              Reset
            </Button>
          )}
        </div>

        {/* Right: Table / Card View Mode Toggle */}
        <div className="flex items-center gap-1 self-end md:self-auto rounded-xl border border-gray-200 bg-gray-50 p-1 dark:border-gray-800 dark:bg-gray-950 shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('table')}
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
            onClick={() => setViewMode('card')}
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

      {/* Main View Area */}
      {viewMode === 'table' ? (
        <ProjectTable
          projects={projects}
          total={total}
          page={page}
          pageSize={pageSize}
          isLoading={isLoading}
          onPageChange={setPage}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p: Project) => (
              <ProjectCard
                key={p.id}
                project={p}
                onArchive={handleArchive}
                onDelete={handleDelete}
              />
            ))}
          </div>

          {projects.length === 0 && !isLoading && (
            <div className="phm-card p-12 text-center text-gray-500">
              <FolderKanban className="mx-auto h-10 w-10 text-gray-400 mb-2" />
              <p className="text-sm font-semibold">No Projects Found</p>
            </div>
          )}
        </div>
      )}

      {/* Confirmation Modal for Delete */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              Confirm Delete Project
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Are you sure you want to delete this project? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setConfirmDeleteId(null)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                isLoading={deleteMutation.isPending}
                onClick={confirmDelete}
              >
                Confirm Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </PageContainer>
  );
}
