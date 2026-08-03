import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { UserCheck, ShieldAlert, Building2 } from 'lucide-react';
import { PageHeader } from '@/shared/components/layout/PageHeader';
import { Button } from '@/shared/components/ui/Button';
import { ClientSearch } from '@/features/project-clients/components/ClientSearch';
import { ClientFilter } from '@/features/project-clients/components/ClientFilter';
import { ClientsTable } from '@/features/project-clients/components/ClientsTable';
import { ClientCard } from '@/features/project-clients/components/ClientCard';
import { AssignClientModal } from '@/features/project-clients/components/AssignClientModal';
import { EditClientAssignmentModal } from '@/features/project-clients/components/EditClientAssignmentModal';
import { ClientProfileDrawer } from '@/features/project-clients/components/ClientProfileDrawer';
import { useProjectClientsState } from '@/features/project-clients/hooks';
import { ProjectClient } from '@/features/project-clients/types';

export interface ProjectClientsPageProps {
  projectId?: string | number;
}

export function ProjectClientsPage({ projectId: propProjectId }: ProjectClientsPageProps) {
  const params = useParams<{ id: string }>();
  const activeProjectId = propProjectId || params.id;

  const {
    canManage,
    isClient,
    clients,
    total,
    organizationClients,
    isLoading,
    isAssigning,
    isUpdating,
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
  } = useProjectClientsState(activeProjectId);

  const [confirmRemoveClient, setConfirmRemoveClient] = useState<ProjectClient | null>(null);

  // Client Authorization Check: Client role has no access
  if (isClient) {
    return (
      <div className="phm-card p-12 text-center space-y-3">
        <ShieldAlert className="mx-auto h-10 w-10 text-amber-500 mb-1" />
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          Access Restricted
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
          Client accounts cannot view client assignment rosters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Page Header */}
      <PageHeader
        title="Project Clients"
        description="Manage assigned enterprise client contacts, feedback privileges, and client delivery oversight."
        actions={
          canManage ? (
            <Button
              onClick={openAssignModal}
              className="bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-700 hover:to-sky-600 text-white shadow-md shadow-sky-500/20"
              leftIcon={<UserCheck className="h-4 w-4" />}
            >
              Assign Client
            </Button>
          ) : undefined
        }
      />

      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <ClientSearch value={searchKeyword} onChange={setSearchKeyword} />

        <ClientFilter
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onReset={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      {/* Main Content Area: Table View vs Card View */}
      {viewMode === 'table' ? (
        <ClientsTable
          clients={clients}
          total={total}
          page={page}
          pageSize={pageSize}
          isLoading={isLoading}
          canManage={canManage}
          onPageChange={setPage}
          onViewProfile={openProfileDrawer}
          onEditClient={openEditModal}
          onRemoveClient={(c) => setConfirmRemoveClient(c)}
          onAssignClient={openAssignModal}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clients.map((client) => (
              <ClientCard
                key={client.id}
                client={client}
                canManage={canManage}
                onViewProfile={openProfileDrawer}
                onEditClient={openEditModal}
                onRemoveClient={(c) => setConfirmRemoveClient(c)}
              />
            ))}
          </div>

          {clients.length === 0 && !isLoading && (
            <div className="phm-card p-12 text-center text-gray-500">
              <Building2 className="mx-auto h-10 w-10 text-gray-400 mb-2" />
              <p className="text-sm font-semibold">No Clients Found</p>
            </div>
          )}
        </div>
      )}

      {/* Assign Client Modal */}
      <AssignClientModal
        isOpen={isAssignModalOpen}
        onClose={closeAssignModal}
        clients={organizationClients}
        onSubmit={handleAssignClient}
        isLoading={isAssigning}
      />

      {/* Edit Client Assignment Modal */}
      <EditClientAssignmentModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        client={selectedClient}
        onSubmit={handleEditClient}
        isLoading={isUpdating}
      />

      {/* Client Profile Summary Drawer */}
      <ClientProfileDrawer
        isOpen={isProfileDrawerOpen}
        onClose={closeProfileDrawer}
        client={selectedClient}
      />

      {/* Remove Confirmation Dialog */}
      {confirmRemoveClient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              Remove Client from Project
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Are you sure you want to remove{' '}
              <strong className="text-gray-900 dark:text-gray-100">
                {[confirmRemoveClient.user?.firstName, confirmRemoveClient.user?.lastName]
                  .filter(Boolean)
                  .join(' ') || 'this client'}
              </strong>{' '}
              from this project? The client user will remain part of your organization account.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setConfirmRemoveClient(null)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  handleRemoveClient(confirmRemoveClient);
                  setConfirmRemoveClient(null);
                }}
              >
                Confirm Remove
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
