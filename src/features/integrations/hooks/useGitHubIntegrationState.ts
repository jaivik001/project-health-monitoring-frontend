import { useAuth } from '@/shared/hooks/useAuth';
import { useIntegrationsStore } from '@/features/integrations/store';
import {
  useProjectRepositories,
  useSyncHistory,
  useOrganizationIntegrations,
  useSyncIntegration,
  useMapRepository,
  useUnmapRepository,
  useDisconnectIntegration,
} from '@/features/integrations/api';
import { RepositoryResource } from '@/features/integrations/types';
import { useOrganizationStore } from '@/features/organization/store';
import { useOrganizationStore as useSharedOrganizationStore } from '@/shared/stores/organizationStore';

export function useGitHubIntegrationState(projectId?: string | number) {
  const { user, organization } = useAuth();
  const { currentOrganization } = useOrganizationStore();
  const selectedOrgId = useSharedOrganizationStore((state) => state.selectedOrganizationId);
  const userRole = user?.role || 'DEVELOPER';

  const rawOrgId = currentOrganization?.id || selectedOrgId || organization?.id || user?.organizationId;
  const orgId = Number(rawOrgId) && !isNaN(Number(rawOrgId)) ? Number(rawOrgId) : 1;

  const canManage = ['OWNER', 'SUPER_ADMIN', 'ADMIN'].includes(userRole);
  const isClient = userRole === 'CLIENT';

  const {
    selectedRepository,
    isMappingModalOpen,
    searchKeyword,
    filterStatus,
    page,
    pageSize,
    openMappingModal,
    closeMappingModal,
    setSearchKeyword,
    setFilterStatus,
    setPage,
    resetFilters,
  } = useIntegrationsStore();

  const { data: integrations = [] } = useOrganizationIntegrations(orgId);
  const githubIntegration = integrations.find(
    (i: any) =>
      i.providerSlug === 'github' ||
      i.providerId === 1 ||
      i.provider?.slug === 'github' ||
      i.provider?.id === 1
  );

  const { data: repositories = [], isLoading: isLoadingRepos } = useProjectRepositories(projectId);
  const { data: syncLogs = [], isLoading: isLoadingLogs } = useSyncHistory({
    integrationId: githubIntegration?.id,
    projectId,
    page: 1,
    limit: 10,
  });

  const syncMutation = useSyncIntegration();
  const mapMutation = useMapRepository(projectId || '');
  const unmapMutation = useUnmapRepository(projectId || '');
  const disconnectMutation = useDisconnectIntegration(orgId);

  const handleSyncNow = () => {
    syncMutation.mutate({
      integrationId: githubIntegration?.id,
      projectId,
    });
  };

  const handleMapRepoSubmit = (payload: any) => {
    mapMutation.mutate(payload, {
      onSuccess: () => closeMappingModal(),
    });
  };

  const handleUnmapRepo = (repo: RepositoryResource) => {
    unmapMutation.mutate(repo.id);
  };

  const handleDisconnect = () => {
    if (githubIntegration) {
      disconnectMutation.mutate(githubIntegration.id);
    }
  };

  const mappedCount = repositories.filter((r) => r.isMapped || r.projectId).length;

  return {
    projectId,
    userRole,
    canManage,
    isClient,
    githubIntegration,
    repositories,
    syncLogs,
    totalRepositories: repositories.length,
    mappedRepositories: mappedCount,
    isLoading: isLoadingRepos || isLoadingLogs,
    isSyncing: syncMutation.isPending,
    isMapping: mapMutation.isPending,
    isUnmapping: unmapMutation.isPending,
    selectedRepository,
    isMappingModalOpen,
    searchKeyword,
    filterStatus,
    page,
    pageSize,
    openMappingModal,
    closeMappingModal,
    setSearchKeyword,
    setFilterStatus,
    setPage,
    resetFilters,
    handleSyncNow,
    handleMapRepoSubmit,
    handleUnmapRepo,
    handleDisconnect,
  };
}
