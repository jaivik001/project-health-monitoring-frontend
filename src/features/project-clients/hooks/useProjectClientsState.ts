import { useAuth } from '@/shared/hooks/useAuth';
import { useProjectClientsStore } from '@/features/project-clients/store';
import {
  useProjectClients,
  useOrganizationClients,
  useAssignProjectClient,
  useUpdateProjectClient,
  useRemoveProjectClient,
} from '@/features/project-clients/api';
import { ProjectClient } from '@/features/project-clients/types';

export function useProjectClientsState(projectId?: string | number) {
  const { user } = useAuth();
  const userRole = user?.role || 'DEVELOPER';

  // Authorization checks
  const canManage = ['OWNER', 'SUPER_ADMIN', 'ADMIN', 'PROJECT_MANAGER'].includes(userRole);
  const isClient = userRole === 'CLIENT';

  const {
    selectedClient,
    isAssignModalOpen,
    isEditModalOpen,
    isProfileDrawerOpen,
    searchKeyword,
    statusFilter,
    viewMode,
    page,
    pageSize,
    openAssignModal,
    closeAssignModal,
    openEditModal,
    closeEditModal,
    openProfileDrawer,
    closeProfileDrawer,
    setSearchKeyword,
    setStatusFilter,
    setViewMode,
    setPage,
    resetFilters,
  } = useProjectClientsStore();

  const { data: clientsData, isLoading: isLoadingClients } = useProjectClients(projectId, {
    search: searchKeyword,
    status: statusFilter,
    page,
    limit: pageSize,
  });

  const { data: organizationClients = [], isLoading: isLoadingOrgClients } = useOrganizationClients();

  const assignClientMutation = useAssignProjectClient(projectId || '');
  const updateClientMutation = useUpdateProjectClient(projectId || '');
  const removeClientMutation = useRemoveProjectClient(projectId || '');

  const clients = clientsData?.clients || [];
  const total = clientsData?.total || 0;

  const handleAssignClient = (payload: any) => {
    assignClientMutation.mutate(payload, {
      onSuccess: () => closeAssignModal(),
    });
  };

  const handleEditClient = (payload: any) => {
    updateClientMutation.mutate(payload, {
      onSuccess: () => closeEditModal(),
    });
  };

  const handleRemoveClient = (client: ProjectClient) => {
    removeClientMutation.mutate(client.id);
  };

  const hasActiveFilters = Boolean(
    searchKeyword || (statusFilter && statusFilter !== 'ALL')
  );

  return {
    projectId,
    userRole,
    canManage,
    isClient,
    clients,
    total,
    organizationClients,
    isLoading: isLoadingClients || isLoadingOrgClients,
    isAssigning: assignClientMutation.isPending,
    isUpdating: updateClientMutation.isPending,
    isRemoving: removeClientMutation.isPending,
    selectedClient,
    isAssignModalOpen,
    isEditModalOpen,
    isProfileDrawerOpen,
    searchKeyword,
    statusFilter,
    viewMode,
    page,
    pageSize,
    hasActiveFilters,
    openAssignModal,
    closeAssignModal,
    openEditModal,
    closeEditModal,
    openProfileDrawer,
    closeProfileDrawer,
    setSearchKeyword,
    setStatusFilter,
    setViewMode,
    setPage,
    resetFilters,
    handleAssignClient,
    handleEditClient,
    handleRemoveClient,
  };
}
