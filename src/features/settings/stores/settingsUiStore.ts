import { create } from 'zustand';
import { SettingsSectionType } from '../types/settings.types';

interface SettingsUiState {
  selectedSection: SettingsSectionType;
  hasUnsavedChanges: boolean;
  setSelectedSection: (section: SettingsSectionType) => void;
  setHasUnsavedChanges: (hasChanges: boolean) => void;
  resetUiState: () => void;
}

export const useSettingsUiStore = create<SettingsUiState>((set) => ({
  selectedSection: 'organization',
  hasUnsavedChanges: false,

  setSelectedSection: (selectedSection) => set({ selectedSection }),
  setHasUnsavedChanges: (hasUnsavedChanges) => set({ hasUnsavedChanges }),
  resetUiState: () => set({ selectedSection: 'organization', hasUnsavedChanges: false }),
}));
