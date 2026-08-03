import { useAuthStore } from '../stores/authStore';
import { hasPermission, hasRole } from '../utils/permissions';
import { UserRole } from '../types/auth.types';

export function useAuth() {
  const { user, organization, accessToken, isAuthenticated, isLoading, login, setUser, setOrganization, clearSession, logout } =
    useAuthStore();

  const checkRole = (roles: UserRole[]) => hasRole(user, roles);
  const checkPermission = (permission: string) => hasPermission(user, permission);

  return {
    user,
    organization,
    accessToken,
    isAuthenticated,
    isLoading,
    login,
    setUser,
    setOrganization,
    clearSession,
    logout,
    hasRole: checkRole,
    hasPermission: checkPermission,
  };
}
