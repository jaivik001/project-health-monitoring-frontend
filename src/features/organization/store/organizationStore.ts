import { create } from 'zustand';
import { Organization } from '@/features/organization/types';
import { useOrganizationStore as useSharedOrganizationStore } from '@/shared/stores/organizationStore';

interface OrganizationFeatureState {
  currentOrganization: Organization | null;
  isLoading: boolean;
  setCurrentOrganization: (org: Organization | null) => void;
  setIsLoading: (loading: boolean) => void;
  clearOrganization: () => void;
}

export const useOrganizationStore = create<OrganizationFeatureState>((set) => ({
  currentOrganization: null,
  isLoading: false,
  setCurrentOrganization: (org) => {
    set({ currentOrganization: org });
    if (org) {
      useSharedOrganizationStore.getState().setSelectedOrganizationId(String(org.id));
    } else {
      useSharedOrganizationStore.getState().setSelectedOrganizationId(null);
    }
  },
  setIsLoading: (loading) => set({ isLoading: loading }),
  clearOrganization: () => {
    set({ currentOrganization: null, isLoading: false });
    useSharedOrganizationStore.getState().setSelectedOrganizationId(null);
  },
}));
