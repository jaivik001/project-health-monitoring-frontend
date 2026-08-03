import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { PageHeader } from '@/shared/components/layout/PageHeader';
import { SyncStatusCard } from '@/features/integrations/components/SyncStatusCard';
import { RepositoryTable } from '@/features/integrations/components/RepositoryTable';
import { RepositoryMappingModal } from '@/features/integrations/components/RepositoryMappingModal';
import { SyncHistoryTable } from '@/features/integrations/components/SyncHistoryTable';
import { useGitHubIntegrationState } from '@/features/integrations/hooks';
import { RepositoryResource } from '@/features/integrations/types';
import { Button } from '@/shared/components/ui/Button';

export interface GithubIntegrationPageProps {
  projectId?: string | number;
  onBack?: () => void;
}

export function GithubIntegrationPage({
  projectId: propProjectId,
  onBack,
}: GithubIntegrationPageProps) {
  const params = useParams<{ id: string }>();
  const activeProjectId = propProjectId || params.id || 1;

  const {
    canManage,
    isClient,
    githubIntegration,
    repositories,
    syncLogs,
    totalRepositories,
    mappedRepositories,
    isLoading,
    isSyncing,
    isMapping,
    selectedRepository,
    isMappingModalOpen,
    page,
    pageSize,
    openMappingModal,
    closeMappingModal,
    setPage,
    handleSyncNow,
    handleMapRepoSubmit,
    handleUnmapRepo,
    handleDisconnect,
  } = useGitHubIntegrationState(activeProjectId);

  const [confirmUnmapRepo, setConfirmUnmapRepo] = useState<RepositoryResource | null>(null);
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);

  if (isClient) {
    return (
      <div className="phm-card p-12 text-center space-y-3">
        <ShieldAlert className="mx-auto h-10 w-10 text-amber-500 mb-1" />
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          Access Restricted
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
          Client accounts do not have access to GitHub Integration settings.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Link */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Provider Selection
        </button>
      )}

      {/* Page Header */}
      <PageHeader
        title="GitHub Integration Workspace"
        description="Monitor repository commits, pull requests, branch status, and activity synchronization."
      />

      {/* Sync Status Overview Card */}
      <SyncStatusCard
        integration={githubIntegration}
        totalRepositories={totalRepositories}
        mappedRepositories={mappedRepositories}
        canManage={canManage}
        onSyncNow={handleSyncNow}
        onDisconnect={() => setConfirmDisconnect(true)}
        isSyncing={isSyncing}
      />

      {/* Main Repository Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
            Project Repositories & Mapped Resources
          </h3>
        </div>

        <RepositoryTable
          repositories={repositories}
          total={totalRepositories}
          page={page}
          pageSize={pageSize}
          isLoading={isLoading}
          canManage={canManage}
          onPageChange={setPage}
          onMapRepo={openMappingModal}
          onUnmapRepo={(repo) => setConfirmUnmapRepo(repo)}
        />
      </div>

      {/* Synchronization Audit Log Table */}
      <SyncHistoryTable logs={syncLogs} isLoading={isLoading} />

      {/* Repository Mapping Modal */}
      <RepositoryMappingModal
        isOpen={isMappingModalOpen}
        onClose={closeMappingModal}
        repository={selectedRepository}
        projectId={activeProjectId}
        integrationId={githubIntegration?.id || 1}
        onSubmit={handleMapRepoSubmit}
        isLoading={isMapping}
      />

      {/* Unmap Repository Confirmation Dialog */}
      {confirmUnmapRepo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              Unmap Repository
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Are you sure you want to unmap{' '}
              <strong className="text-gray-900 dark:text-gray-100">
                {confirmUnmapRepo.fullName || confirmUnmapRepo.name}
              </strong>{' '}
              from this project workspace?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setConfirmUnmapRepo(null)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  handleUnmapRepo(confirmUnmapRepo);
                  setConfirmUnmapRepo(null);
                }}
              >
                Confirm Unmap
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Disconnect Integration Confirmation Dialog */}
      {confirmDisconnect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              Disconnect GitHub Integration
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Are you sure you want to disconnect GitHub? This will stop repository tracking and activity sync for this organization.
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
