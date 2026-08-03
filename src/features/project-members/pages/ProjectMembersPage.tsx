import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { UserPlus, ShieldAlert, Users } from 'lucide-react';
import { PageHeader } from '@/shared/components/layout/PageHeader';
import { Button } from '@/shared/components/ui/Button';
import { MemberSearch } from '@/features/project-members/components/MemberSearch';
import { MemberFilter } from '@/features/project-members/components/MemberFilter';
import { MembersTable } from '@/features/project-members/components/MembersTable';
import { MemberCard } from '@/features/project-members/components/MemberCard';
import { AddProjectMemberModal } from '@/features/project-members/components/AddProjectMemberModal';
import { EditProjectMemberModal } from '@/features/project-members/components/EditProjectMemberModal';
import { MemberProfileDrawer } from '@/features/project-members/components/MemberProfileDrawer';
import { useProjectMembersState } from '@/features/project-members/hooks';
import { ProjectMember } from '@/features/project-members/types';

export interface ProjectMembersPageProps {
  projectId?: string | number;
}

export function ProjectMembersPage({ projectId: propProjectId }: ProjectMembersPageProps) {
  const params = useParams<{ id: string }>();
  const activeProjectId = propProjectId || params.id;

  const {
    canManage,
    isClient,
    members,
    total,
    users,
    roles,
    isLoading,
    isAdding,
    isUpdating,
    selectedMember,
    isAddModalOpen,
    isEditModalOpen,
    isProfileDrawerOpen,
    searchKeyword,
    roleFilter,
    statusFilter,
    viewMode,
    page,
    pageSize,
    hasActiveFilters,
    openAddModal,
    closeAddModal,
    openEditModal,
    closeEditModal,
    openProfileDrawer,
    closeProfileDrawer,
    setSearchKeyword,
    setRoleFilter,
    setStatusFilter,
    setViewMode,
    setPage,
    resetFilters,
    handleAddMember,
    handleEditMember,
    handleRemoveMember,
  } = useProjectMembersState(activeProjectId);

  const [confirmRemoveMember, setConfirmRemoveMember] = useState<ProjectMember | null>(null);

  // Client Authorization Check: Client role has no access
  if (isClient) {
    return (
      <div className="phm-card p-12 text-center space-y-3">
        <ShieldAlert className="mx-auto h-10 w-10 text-amber-500 mb-1" />
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          Access Restricted
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
          Client accounts do not have permission to view internal team membership details.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Page Header */}
      <PageHeader
        title="Project Members"
        description="Manage assigned engineering team members, project roles, and resource allocations."
        actions={
          canManage ? (
            <Button
              onClick={openAddModal}
              className="bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white shadow-md shadow-brand-500/20"
              leftIcon={<UserPlus className="h-4 w-4" />}
            >
              Add Member
            </Button>
          ) : undefined
        }
      />

      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <MemberSearch value={searchKeyword} onChange={setSearchKeyword} />

        <MemberFilter
          roleFilter={roleFilter}
          onRoleFilterChange={setRoleFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          roles={roles}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onReset={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      {/* Main Content Area: Table View vs Card View */}
      {viewMode === 'table' ? (
        <MembersTable
          members={members}
          total={total}
          page={page}
          pageSize={pageSize}
          isLoading={isLoading}
          canManage={canManage}
          onPageChange={setPage}
          onViewProfile={openProfileDrawer}
          onEditMember={openEditModal}
          onRemoveMember={(m) => setConfirmRemoveMember(m)}
          onAddMember={openAddModal}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                canManage={canManage}
                onViewProfile={openProfileDrawer}
                onEditMember={openEditModal}
                onRemoveMember={(m) => setConfirmRemoveMember(m)}
              />
            ))}
          </div>

          {members.length === 0 && !isLoading && (
            <div className="phm-card p-12 text-center text-gray-500">
              <Users className="mx-auto h-10 w-10 text-gray-400 mb-2" />
              <p className="text-sm font-semibold">No Members Found</p>
            </div>
          )}
        </div>
      )}

      {/* Add Member Modal */}
      <AddProjectMemberModal
        isOpen={isAddModalOpen}
        onClose={closeAddModal}
        users={users}
        roles={roles}
        onSubmit={handleAddMember}
        isLoading={isAdding}
      />

      {/* Edit Member Modal */}
      <EditProjectMemberModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        member={selectedMember}
        roles={roles}
        onSubmit={handleEditMember}
        isLoading={isUpdating}
      />

      {/* Member Profile Summary Drawer */}
      <MemberProfileDrawer
        isOpen={isProfileDrawerOpen}
        onClose={closeProfileDrawer}
        member={selectedMember}
      />

      {/* Remove Confirmation Dialog */}
      {confirmRemoveMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              Remove Member from Project
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Are you sure you want to remove{' '}
              <strong className="text-gray-900 dark:text-gray-100">
                {[confirmRemoveMember.user?.firstName, confirmRemoveMember.user?.lastName]
                  .filter(Boolean)
                  .join(' ') || 'this member'}
              </strong>{' '}
              from this project? The user will remain part of your organization workspace.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setConfirmRemoveMember(null)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  handleRemoveMember(confirmRemoveMember);
                  setConfirmRemoveMember(null);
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
