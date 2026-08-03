import { AuthUser } from '../../features/auth/types/auth.types';
import { UserRole } from '../types/auth.types';

export function hasRole(user: AuthUser | null, allowedRoles: UserRole[]): boolean {
  if (!user) return false;
  return allowedRoles.includes(user.role);
}

export function hasPermission(user: AuthUser | null, requiredPermission: string): boolean {
  if (!user) return false;
  if (user.role === 'ADMIN') return true; // Admin bypass
  if (!user.permissions) return false;
  return user.permissions.includes(requiredPermission);
}

export function canManageProject(user: AuthUser | null): boolean {
  if (!user) return false;
  return ['ADMIN', 'MANAGER'].includes(user.role);
}
