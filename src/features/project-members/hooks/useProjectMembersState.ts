import { useAuth } from '@/shared/hooks/useAuth';
import { useProjectMembersStore } from '@/features/project-members/store';
import {
  useProjectMembers,
  useOrganizationUsers,
  useProjectRoles,
  useAddProjectMember,
  useUpdateProjectMember,
  useRemoveProjectMember,
} from '@/features/project-members/api';
import { ProjectMember } from '@/features/project-members/types';

export function useProjectMembersState(projectId?: string | number) {
  const { user } = useAuth();
  const userRole = user?.role || 'DEVELOPER';

  // Authorization checks
  const canManage = ['OWNER', 'SUPER_ADMIN', 'ADMIN', 'PROJECT_MANAGER'].includes(userRole);
  const isClient = userRole === 'CLIENT';

  const {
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
  } = useProjectMembersStore();

  const { data: membersData, isLoading: isLoadingMembers } = useProjectMembers(projectId, {
    search: searchKeyword,
    roleId: roleFilter,
    status: statusFilter,
    page,
    limit: pageSize,
  });

  const { data: users = [], isLoading: isLoadingUsers } = useOrganizationUsers();
  const { data: roles = [], isLoading: isLoadingRoles } = useProjectRoles();

  const addMemberMutation = useAddProjectMember(projectId || '');
  const updateMemberMutation = useUpdateProjectMember(projectId || '');
  const removeMemberMutation = useRemoveProjectMember(projectId || '');

  const members = membersData?.members || [];
  const total = membersData?.total || 0;

  const handleAddMember = (payload: any) => {
    addMemberMutation.mutate(payload, {
      onSuccess: () => closeAddModal(),
    });
  };

  const handleEditMember = (payload: any) => {
    updateMemberMutation.mutate(payload, {
      onSuccess: () => closeEditModal(),
    });
  };

  const handleRemoveMember = (member: ProjectMember) => {
    removeMemberMutation.mutate(member.id);
  };

  const hasActiveFilters = Boolean(
    searchKeyword || (roleFilter && roleFilter !== 'ALL') || (statusFilter && statusFilter !== 'ALL')
  );

  return {
    projectId,
    userRole,
    canManage,
    isClient,
    members,
    total,
    users,
    roles,
    isLoading: isLoadingMembers || isLoadingUsers || isLoadingRoles,
    isAdding: addMemberMutation.isPending,
    isUpdating: updateMemberMutation.isPending,
    isRemoving: removeMemberMutation.isPending,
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
  };
}
