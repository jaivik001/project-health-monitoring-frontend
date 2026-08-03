import { create } from 'zustand';
import { STORAGE_KEYS } from '../constants/storage.constants';
import { storage } from '../utils/storage';

interface OrganizationState {
  selectedOrganizationId: string | null;
  setSelectedOrganizationId: (orgId: string | null) => void;
}

export const useOrganizationStore = create<OrganizationState>((set) => {
  const initialOrgId = storage.get<string>(STORAGE_KEYS.SELECTED_ORG);

  return {
    selectedOrganizationId: initialOrgId,
    setSelectedOrganizationId: (orgId: string | null) => {
      if (orgId) {
        storage.set(STORAGE_KEYS.SELECTED_ORG, orgId);
      } else {
        storage.remove(STORAGE_KEYS.SELECTED_ORG);
      }
      set({ selectedOrganizationId: orgId });
    },
  };
});
