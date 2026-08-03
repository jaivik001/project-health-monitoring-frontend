import { create } from 'zustand';
import { IntegrationProviderSlug, RepositoryResource } from '@/features/integrations/types';

interface IntegrationsUIState {
  selectedProviderSlug: IntegrationProviderSlug;
  selectedRepository: RepositoryResource | null;
  isMappingModalOpen: boolean;
  searchKeyword: string;
  filterStatus: string;
  page: number;
  pageSize: number;

  setSelectedProviderSlug: (slug: IntegrationProviderSlug) => void;
  setSelectedRepository: (repo: RepositoryResource | null) => void;
  openMappingModal: (repo?: RepositoryResource) => void;
  closeMappingModal: () => void;
  setSearchKeyword: (keyword: string) => void;
  setFilterStatus: (status: string) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
}

export const useIntegrationsStore = create<IntegrationsUIState>((set) => ({
  selectedProviderSlug: 'github',
  selectedRepository: null,
  isMappingModalOpen: false,
  searchKeyword: '',
  filterStatus: 'ALL',
  page: 1,
  pageSize: 10,

  setSelectedProviderSlug: (slug) => set({ selectedProviderSlug: slug }),
  setSelectedRepository: (repo) => set({ selectedRepository: repo }),
  openMappingModal: (repo) =>
    set({
      selectedRepository: repo || null,
      isMappingModalOpen: true,
    }),
  closeMappingModal: () =>
    set({
      isMappingModalOpen: false,
      selectedRepository: null,
    }),
  setSearchKeyword: (keyword) => set({ searchKeyword: keyword, page: 1 }),
  setFilterStatus: (status) => set({ filterStatus: status, page: 1 }),
  setPage: (page) => set({ page }),
  resetFilters: () => set({ searchKeyword: '', filterStatus: 'ALL', page: 1 }),
}));
