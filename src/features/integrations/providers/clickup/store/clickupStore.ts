import { create } from 'zustand';

interface ClickUpUIState {
  selectedWorkspaceId: string | number | null;
  selectedSpaceId: string | number | null;
  selectedFolderId: string | number | null;
  selectedListId: string | number | null;
  activeStep: 1 | 2 | 3 | 4;
  isMappingModalOpen: boolean;

  setSelectedWorkspaceId: (id: string | number | null) => void;
  setSelectedSpaceId: (id: string | number | null) => void;
  setSelectedFolderId: (id: string | number | null) => void;
  setSelectedListId: (id: string | number | null) => void;
  setActiveStep: (step: 1 | 2 | 3 | 4) => void;
  openMappingModal: () => void;
  closeMappingModal: () => void;
  resetHierarchy: () => void;
}

export const useClickUpStore = create<ClickUpUIState>((set) => ({
  selectedWorkspaceId: null,
  selectedSpaceId: null,
  selectedFolderId: null,
  selectedListId: null,
  activeStep: 1,
  isMappingModalOpen: false,

  setSelectedWorkspaceId: (id) =>
    set({
      selectedWorkspaceId: id,
      selectedSpaceId: null,
      selectedFolderId: null,
      selectedListId: null,
      activeStep: id ? 2 : 1,
    }),

  setSelectedSpaceId: (id) =>
    set({
      selectedSpaceId: id,
      selectedFolderId: null,
      selectedListId: null,
      activeStep: id ? 3 : 2,
    }),

  setSelectedFolderId: (id) =>
    set({
      selectedFolderId: id,
      selectedListId: null,
      activeStep: id ? 4 : 3,
    }),

  setSelectedListId: (id) => set({ selectedListId: id }),

  setActiveStep: (step) => set({ activeStep: step }),

  openMappingModal: () => set({ isMappingModalOpen: true }),
  closeMappingModal: () => set({ isMappingModalOpen: false }),

  resetHierarchy: () =>
    set({
      selectedWorkspaceId: null,
      selectedSpaceId: null,
      selectedFolderId: null,
      selectedListId: null,
      activeStep: 1,
    }),
}));
