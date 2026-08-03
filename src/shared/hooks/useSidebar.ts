import { useSidebarStore } from '../stores/sidebarStore';

export function useSidebar() {
  const {
    isCollapsed,
    isMobileOpen,
    toggleCollapsed,
    setCollapsed,
    toggleMobileOpen,
    setMobileOpen,
  } = useSidebarStore();

  return {
    isCollapsed,
    isMobileOpen,
    toggleCollapsed,
    setCollapsed,
    toggleMobileOpen,
    setMobileOpen,
  };
}
