import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ShieldAlert, CheckSquare, Layers, X, Link2 } from 'lucide-react';
import { PageHeader } from '@/shared/components/layout/PageHeader';
import { Button } from '@/shared/components/ui/Button';
import { useClickUpState } from '@/features/integrations/providers/clickup/hooks';
import { WorkspaceSelector } from './WorkspaceSelector';
import { SpaceSelector } from './SpaceSelector';
import { FolderSelector } from './FolderSelector';
import { ListSelector } from './ListSelector';
import { ResourceMappingTable } from './ResourceMappingTable';
import { SyncStatusCard } from './SyncStatusCard';
import { SyncHistoryTable } from './SyncHistoryTable';
import { ProviderHealthCard } from './ProviderHealthCard';

export interface ClickUpProviderViewProps {
  projectId?: string | number;
  onBack?: () => void;
}

export function ClickUpProviderView({ projectId: propProjectId, onBack }: ClickUpProviderViewProps) {
  const params = useParams<{ id: string }>();
  const activeProjectId = propProjectId || params.id || 1;

  const {
    canManage,
    isClient,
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
    isMappingModalOpen,
    isLoadingSpaces,
    isLoadingFolders,
    isLoadingLists,
    isConnecting,
    isMapping,
    isSyncing,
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
  } = useClickUpState(activeProjectId);

  const [confirmDisconnect, setConfirmDisconnect] = useState(false);

  if (isClient) {
    return (
      <div className="phm-card p-12 text-center space-y-3">
        <ShieldAlert className="mx-auto h-10 w-10 text-amber-500 mb-1" />
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          Access Restricted
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
          Client accounts do not have access to ClickUp Integration settings.
        </p>
      </div>
    );
  }

  if (!isConnected) {
    return (
      <div className="space-y-6">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Integration Workspace
          </button>
        )}

        <PageHeader
          title="ClickUp Integration Provider"
          description="Connect your ClickUp workspaces to track task completion status and sprint deliverables."
        />

        <div className="phm-card p-12 text-center space-y-4 max-w-xl mx-auto">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-300 mx-auto shadow-2xs">
            <CheckSquare className="h-8 w-8" />
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Connect ClickUp Provider
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              ClickUp is currently not connected. Connect your ClickUp account to select workspaces, spaces, and lists.
            </p>
          </div>

          {canManage && (
            <div className="pt-2">
              <Button
                isLoading={isConnecting}
                onClick={handleConnect}
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20"
              >
                Connect ClickUp Account
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Navigation Link */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Provider Selection
        </button>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <PageHeader
          title="ClickUp Integration Workspace"
          description="Manage ClickUp hierarchy list mappings, task synchronization status, and audit history."
        />

        {canManage && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setConfirmDisconnect(true)}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30 self-start sm:self-auto"
          >
            Disconnect ClickUp
          </Button>
        )}
      </div>

      {/* Sync Status Card */}
      <SyncStatusCard
        syncStatus={syncStatus}
        canManage={canManage}
        onSyncNow={handleSyncNow}
        isSyncing={isSyncing}
      />

      {/* Provider Health Card */}
      <ProviderHealthCard />

      {/* Mapped ClickUp Lists Resource Table */}
      <ResourceMappingTable
        mappings={[]}
        canManage={canManage}
        onMapList={openMappingModal}
        onUnmapList={handleUnmapList}
      />

      {/* Sync History Audit Log */}
      <SyncHistoryTable logs={syncLogs} />

      {/* Hierarchy Stepper Mapping Modal */}
      {isMappingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-300">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                    ClickUp Hierarchy List Selector
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Select Workspace → Space → Folder → List to map to project workspace.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeMappingModal}
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Stepper Selection Flow */}
            <div className="space-y-6">
              {/* Step 1: Workspace */}
              <WorkspaceSelector
                workspaces={workspaces}
                selectedWorkspaceId={selectedWorkspaceId}
                onSelectWorkspace={handleSelectWorkspace}
              />

              {/* Step 2: Space */}
              {selectedWorkspaceId && (
                <SpaceSelector
                  spaces={spaces}
                  selectedSpaceId={selectedSpaceId}
                  onSelectSpace={handleSelectSpace}
                  isLoading={isLoadingSpaces}
                />
              )}

              {/* Step 3: Folder */}
              {selectedSpaceId && (
                <FolderSelector
                  folders={folders}
                  selectedFolderId={selectedFolderId}
                  onSelectFolder={handleSelectFolder}
                  isLoading={isLoadingFolders}
                />
              )}

              {/* Step 4: List */}
              {selectedSpaceId && (
                <ListSelector
                  lists={lists}
                  selectedListId={selectedListId}
                  onSelectList={handleSelectList}
                  isLoading={isLoadingLists}
                />
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              <Button variant="outline" size="sm" onClick={closeMappingModal}>
                Cancel
              </Button>
              <Button
                size="sm"
                disabled={!selectedListId}
                isLoading={isMapping}
                onClick={handleConfirmMapList}
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20"
                leftIcon={<Link2 className="h-4 w-4" />}
              >
                Confirm List Mapping
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Disconnect Dialog */}
      {confirmDisconnect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              Disconnect ClickUp
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Are you sure you want to disconnect ClickUp? This will stop task tracking and sync for this workspace.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setConfirmDisconnect(false)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  handleDisconnect();
                  setConfirmDisconnect(false);
                }}
              >
                Confirm Disconnect
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
