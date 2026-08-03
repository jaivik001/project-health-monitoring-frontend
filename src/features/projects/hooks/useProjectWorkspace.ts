import { useParams } from 'react-router-dom';
import { useProject, useArchiveProject, useDeleteProject } from '@/features/projects/api';
import { useProjectStore } from '@/features/projects/store';
import { ProjectWorkspaceTab } from '@/features/projects/types';

export function useProjectWorkspace() {
  const { id } = useParams<{ id: string }>();
  const { activeTab, setActiveTab } = useProjectStore();

  const { data: project, isLoading, isError, error } = useProject(id);
  const archiveMutation = useArchiveProject();
  const deleteMutation = useDeleteProject();

  const handleTabChange = (tab: ProjectWorkspaceTab) => {
    setActiveTab(tab);
  };

  const handleArchive = (targetId?: string | number) => {
    const projId = targetId || id;
    if (projId) {
      archiveMutation.mutate(projId);
    }
  };

  const handleDelete = (targetId?: string | number) => {
    const projId = targetId || id;
    if (projId) {
      deleteMutation.mutate(projId);
    }
  };

  return {
    projectId: id,
    project,
    isLoading,
    isError,
    error,
    activeTab,
    handleTabChange,
    handleArchive,
    handleDelete,
    isArchiving: archiveMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
