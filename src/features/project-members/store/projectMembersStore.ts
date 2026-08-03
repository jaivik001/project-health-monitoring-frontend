import { create } from 'zustand';
import { ProjectMember } from '@/features/project-members/types';

interface ProjectMembersUIState {
  selectedMember: ProjectMember | null;
  isAddModalOpen: boolean;
  isEditModalOpen: boolean;
  isProfileDrawerOpen: boolean;
  searchKeyword: string;
  roleFilter: string;
  statusFilter: 'ACTIVE' | 'INACTIVE' | 'ALL';
  viewMode: 'table' | 'card';
  page: number;
  pageSize: number;

  setSelectedMember: (member: ProjectMember | null) => void;
  openAddModal: () => void;
  closeAddModal: () => void;
  openEditModal: (member: ProjectMember) => void;
  closeEditModal: () => void;
  openProfileDrawer: (member: ProjectMember) => void;
  closeProfileDrawer: () => void;
  setSearchKeyword: (keyword: string) => void;
  setRoleFilter: (roleId: string) => void;
  setStatusFilter: (status: 'ACTIVE' | 'INACTIVE' | 'ALL') => void;
  setViewMode: (mode: 'table' | 'card') => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
}

export const useProjectMembersStore = create<ProjectMembersUIState>((set) => ({
  selectedMember: null,
  isAddModalOpen: false,
  isEditModalOpen: false,
  isProfileDrawerOpen: false,
  searchKeyword: '',
  roleFilter: 'ALL',
  statusFilter: 'ALL',
  viewMode: 'table',
  page: 1,
  pageSize: 10,

  setSelectedMember: (member) => set({ selectedMember: member }),
  openAddModal: () => set({ isAddModalOpen: true }),
  closeAddModal: () => set({ isAddModalOpen: false }),
  openEditModal: (member) => set({ selectedMember: member, isEditModalOpen: true }),
  closeEditModal: () => set({ isEditModalOpen: false, selectedMember: null }),
  openProfileDrawer: (member) => set({ selectedMember: member, isProfileDrawerOpen: true }),
  closeProfileDrawer: () => set({ isProfileDrawerOpen: false }),
  setSearchKeyword: (keyword) => set({ searchKeyword: keyword, page: 1 }),
  setRoleFilter: (roleId) => set({ roleFilter: roleId, page: 1 }),
  setStatusFilter: (status) => set({ statusFilter: status, page: 1 }),
  setViewMode: (mode) => set({ viewMode: mode }),
  setPage: (page) => set({ page }),
  resetFilters: () =>
    set({
      searchKeyword: '',
      roleFilter: 'ALL',
      statusFilter: 'ALL',
      page: 1,
    }),
}));
