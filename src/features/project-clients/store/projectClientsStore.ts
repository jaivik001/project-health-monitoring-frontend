import { create } from 'zustand';
import { ProjectClient } from '@/features/project-clients/types';

interface ProjectClientsUIState {
  selectedClient: ProjectClient | null;
  isAssignModalOpen: boolean;
  isEditModalOpen: boolean;
  isProfileDrawerOpen: boolean;
  searchKeyword: string;
  statusFilter: 'ACTIVE' | 'INACTIVE' | 'ALL';
  viewMode: 'table' | 'card';
  page: number;
  pageSize: number;

  setSelectedClient: (client: ProjectClient | null) => void;
  openAssignModal: () => void;
  closeAssignModal: () => void;
  openEditModal: (client: ProjectClient) => void;
  closeEditModal: () => void;
  openProfileDrawer: (client: ProjectClient) => void;
  closeProfileDrawer: () => void;
  setSearchKeyword: (keyword: string) => void;
  setStatusFilter: (status: 'ACTIVE' | 'INACTIVE' | 'ALL') => void;
  setViewMode: (mode: 'table' | 'card') => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
}

export const useProjectClientsStore = create<ProjectClientsUIState>((set) => ({
  selectedClient: null,
  isAssignModalOpen: false,
  isEditModalOpen: false,
  isProfileDrawerOpen: false,
  searchKeyword: '',
  statusFilter: 'ALL',
  viewMode: 'table',
  page: 1,
  pageSize: 10,

  setSelectedClient: (client) => set({ selectedClient: client }),
  openAssignModal: () => set({ isAssignModalOpen: true }),
  closeAssignModal: () => set({ isAssignModalOpen: false }),
  openEditModal: (client) => set({ selectedClient: client, isEditModalOpen: true }),
  closeEditModal: () => set({ isEditModalOpen: false, selectedClient: null }),
  openProfileDrawer: (client) => set({ selectedClient: client, isProfileDrawerOpen: true }),
  closeProfileDrawer: () => set({ isProfileDrawerOpen: false }),
  setSearchKeyword: (keyword) => set({ searchKeyword: keyword, page: 1 }),
  setStatusFilter: (status) => set({ statusFilter: status, page: 1 }),
  setViewMode: (mode) => set({ viewMode: mode }),
  setPage: (page) => set({ page }),
  resetFilters: () =>
    set({
      searchKeyword: '',
      statusFilter: 'ALL',
      page: 1,
    }),
}));
