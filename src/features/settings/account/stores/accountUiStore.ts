import { create } from 'zustand';
import { AccountTabType } from '../types/account.types';

interface AccountUiState {
  activeTab: AccountTabType;
  imagePreviewUrl: string | null;
  hasUnsavedChanges: boolean;
  setActiveTab: (tab: AccountTabType) => void;
  setImagePreviewUrl: (url: string | null) => void;
  setHasUnsavedChanges: (hasChanges: boolean) => void;
  resetUiState: () => void;
}

export const useAccountUiStore = create<AccountUiState>((set) => ({
  activeTab: 'profile',
  imagePreviewUrl: null,
  hasUnsavedChanges: false,

  setActiveTab: (activeTab) => set({ activeTab }),
  setImagePreviewUrl: (imagePreviewUrl) => set({ imagePreviewUrl }),
  setHasUnsavedChanges: (hasUnsavedChanges) => set({ hasUnsavedChanges }),
  resetUiState: () => set({ activeTab: 'profile', imagePreviewUrl: null, hasUnsavedChanges: false }),
}));
