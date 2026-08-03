import { useAuth } from '@/shared/hooks/useAuth';
import { useClickUpStore } from '@/features/integrations/providers/clickup/store';
import {
  useClickUpConnection,
  useClickUpWorkspaces,
  useClickUpSpaces,
  useClickUpFolders,
  useClickUpLists,
  useClickUpSyncStatus,
  useClickUpSyncHistory,
  useConnectClickUp,
  useDisconnectClickUp,
  useMapClickUpList,
  useUnmapClickUpList,
  useSyncClickUp,
} from '@/features/integrations/providers/clickup/api';
import {
  ClickUpWorkspace,
  ClickUpSpace,
  ClickUpFolder,
  ClickUpList,
  ClickUpResourceMapping,
} from '@/features/integrations/providers/clickup/types';
import { useOrganizationStore } from '@/features/organization/store';
import { useOrganizationStore as useSharedOrganizationStore } from '@/shared/stores/organizationStore';

export function useClickUpState(projectId?: string | number) {
  const { user, organization } = useAuth();
  const { currentOrganization } = useOrganizationStore();
  const selectedOrgId = useSharedOrganizationStore((state) => state.selectedOrganizationId);
  const userRole = user?.role || 'DEVELOPER';

  const rawOrgId = currentOrganization?.id || selectedOrgId || organization?.id || user?.organizationId;
  const orgId = Number(rawOrgId) && !isNaN(Number(rawOrgId)) ? Number(rawOrgId) : 1;

  const canManage = ['OWNER', 'SUPER_ADMIN', 'ADMIN'].includes(userRole);
  const isClient = userRole === 'CLIENT';

  const {
    selectedWorkspaceId,
    selectedSpaceId,
    selectedFolderId,
    selectedListId,
    activeStep,
    isMappingModalOpen,
    setSelectedWorkspaceId,
    setSelectedSpaceId,
    setSelectedFolderId,
    setSelectedListId,
    setActiveStep,
    openMappingModal,
    closeMappingModal,
    resetHierarchy,
  } = useClickUpStore();

  const { data: connection, isLoading: isLoadingConn } = useClickUpConnection(orgId);
  const isConnected = Boolean(connection && connection.status === 'ACTIVE');

  const { data: workspaces = [], isLoading: isLoadingWs } = useClickUpWorkspaces(isConnected);
  const { data: spaces = [], isLoading: isLoadingSpaces } = useClickUpSpaces(selectedWorkspaceId);
  const { data: folders = [], isLoading: isLoadingFolders } = useClickUpFolders(selectedSpaceId);
  const { data: lists = [], isLoading: isLoadingLists } = useClickUpLists(
    selectedFolderId,
    selectedSpaceId
  );

  const { data: syncStatus } = useClickUpSyncStatus(projectId);
  const { data: syncLogs = [] } = useClickUpSyncHistory(connection?.id);

  const connectMutation = useConnectClickUp(orgId);
  const disconnectMutation = useDisconnectClickUp(orgId);
  const mapMutation = useMapClickUpList(projectId || '');
  const unmapMutation = useUnmapClickUpList(projectId || '');
  const syncMutation = useSyncClickUp();

  const handleConnect = () => {
    connectMutation.mutate(orgId);
  };

  const handleDisconnect = () => {
    if (connection) {
      disconnectMutation.mutate(connection.id);
    }
  };

  const handleSelectWorkspace = (ws: ClickUpWorkspace) => {
    setSelectedWorkspaceId(ws.id);
  };

  const handleSelectSpace = (sp: ClickUpSpace) => {
    setSelectedSpaceId(sp.id);
  };

  const handleSelectFolder = (fl: ClickUpFolder) => {
    setSelectedFolderId(fl.id);
  };

  const handleSelectList = (ls: ClickUpList) => {
    setSelectedListId(ls.id);
  };

  const handleConfirmMapList = () => {
    if (!selectedListId) return;
    const selectedList = lists.find((l) => String(l.id) === String(selectedListId));

    mapMutation.mutate(
      {
        projectId: projectId || 1,
        integrationId: connection?.id || 2,
        resourceType: 'CLICKUP_LIST',
        externalResourceId: String(selectedListId),
        name: selectedList?.name || 'ClickUp List',
        workspaceId: selectedWorkspaceId || undefined,
        spaceId: selectedSpaceId || undefined,
        folderId: selectedFolderId || undefined,
      },
      {
        onSuccess: () => {
          closeMappingModal();
          resetHierarchy();
        },
      }
    );
  };

  const handleUnmapList = (mapping: ClickUpResourceMapping) => {
    unmapMutation.mutate(mapping.id);
  };

  const handleSyncNow = () => {
    syncMutation.mutate({
      integrationId: connection?.id,
      projectId,
    });
  };

  return {
    projectId,
    userRole,
    canManage,
    isClient,
    connection,
    isConnected,
    workspaces,
    spaces,
    folders,
    lists,
    syncStatus,
    syncLogs,
    selectedWorkspaceId,
    selectedSpaceId,
    selectedFolderId,
    selectedListId,
    activeStep,
    isMappingModalOpen,
    isLoading: isLoadingConn || isLoadingWs,
    isLoadingSpaces,
    isLoadingFolders,
    isLoadingLists,
    isConnecting: connectMutation.isPending,
    isDisconnecting: disconnectMutation.isPending,
    isMapping: mapMutation.isPending,
    isSyncing: syncMutation.isPending,
    handleConnect,
    handleDisconnect,
    handleSelectWorkspace,
    handleSelectSpace,
    handleSelectFolder,
    handleSelectList,
    handleConfirmMapList,
    handleUnmapList,
    handleSyncNow,
    openMappingModal,
    closeMappingModal,
    resetHierarchy,
    setActiveStep,
  };
}
