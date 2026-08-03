import { create } from 'zustand';
import { STORAGE_KEYS } from '../constants/storage.constants';
import { storage } from '../utils/storage';

export interface SidebarState {
  collapsed: boolean;
  mobileOpen: boolean;
  isCollapsed: boolean;
  isMobileOpen: boolean;
  toggle: () => void;
  toggleCollapsed: () => void;
  collapse: () => void;
  expand: () => void;
  setCollapsed: (collapsed: boolean) => void;
  close: () => void;
  toggleMobileOpen: () => void;
  setMobileOpen: (open: boolean) => void;
}

export const useSidebarStore = create<SidebarState>((set) => {
  const initialCollapsed = storage.get<boolean>(STORAGE_KEYS.SIDEBAR_COLLAPSED) ?? false;

  return {
    collapsed: initialCollapsed,
    mobileOpen: false,
    isCollapsed: initialCollapsed,
    isMobileOpen: false,

    toggle: () =>
      set((state) => {
        const nextState = !state.collapsed;
        storage.set(STORAGE_KEYS.SIDEBAR_COLLAPSED, nextState);
        return { collapsed: nextState, isCollapsed: nextState };
      }),

    toggleCollapsed: () =>
      set((state) => {
        const nextState = !state.collapsed;
        storage.set(STORAGE_KEYS.SIDEBAR_COLLAPSED, nextState);
        return { collapsed: nextState, isCollapsed: nextState };
      }),

    collapse: () => {
      storage.set(STORAGE_KEYS.SIDEBAR_COLLAPSED, true);
      set({ collapsed: true, isCollapsed: true });
    },

    expand: () => {
      storage.set(STORAGE_KEYS.SIDEBAR_COLLAPSED, false);
      set({ collapsed: false, isCollapsed: false });
    },

    setCollapsed: (collapsed: boolean) => {
      storage.set(STORAGE_KEYS.SIDEBAR_COLLAPSED, collapsed);
      set({ collapsed, isCollapsed: collapsed });
    },

    close: () => set({ mobileOpen: false, isMobileOpen: false }),

    toggleMobileOpen: () =>
      set((state) => ({ mobileOpen: !state.mobileOpen, isMobileOpen: !state.mobileOpen })),

    setMobileOpen: (open: boolean) => set({ mobileOpen: open, isMobileOpen: open }),
  };
});
