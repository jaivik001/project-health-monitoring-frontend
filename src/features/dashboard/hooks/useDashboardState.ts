import { useState, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/shared/stores/authStore';
import { DashboardRole, WidgetConfig } from '../types/dashboard.types';
import { ROLE_LAYOUT_MAP, DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';

export function mapUserRoleToDashboardRole(role?: string): DashboardRole {
  if (!role) return 'OWNER';
  const normalized = role.toUpperCase();
  if (normalized.includes('OWNER') || normalized.includes('SUPER_ADMIN') || normalized.includes('ADMIN')) {
    return 'OWNER';
  }
  if (normalized.includes('MANAGER') || normalized.includes('PM')) {
    return 'PROJECT_MANAGER';
  }
  if (normalized.includes('DEVELOPER') || normalized.includes('DEV')) {
    return 'DEVELOPER';
  }
  if (normalized.includes('CLIENT')) {
    return 'CLIENT';
  }
  return 'OWNER';
}

export function useDashboardState() {
  const user = useAuthStore((state) => state.user);
  const activeRole = mapUserRoleToDashboardRole(user?.role);
  const layout: WidgetConfig[] = ROLE_LAYOUT_MAP[activeRole] || ROLE_LAYOUT_MAP.OWNER;

  const [isRefreshingAll, setIsRefreshingAll] = useState(false);
  const queryClient = useQueryClient();

  const refreshAllWidgets = useCallback(async () => {
    setIsRefreshingAll(true);
    try {
      await queryClient.invalidateQueries({ queryKey: DASHBOARD_QUERY_KEYS.ALL });
      toast.success('All dashboard widgets refreshed');
    } catch {
      toast.error('Failed to refresh some widgets');
    } finally {
      setIsRefreshingAll(false);
    }
  }, [queryClient]);

  return {
    activeRole,
    layout,
    isRefreshingAll,
    refreshAllWidgets,
  };
}
