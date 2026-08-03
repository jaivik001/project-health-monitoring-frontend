import { AuthUser, Organization, AuthState as FeatureAuthState } from '../../features/auth/types/auth.types';

export type UserRole = 'SUPER_ADMIN' | 'OWNER' | 'ADMIN' | 'MANAGER' | 'DEVELOPER' | 'CLIENT' | 'VIEWER';

export interface UserPermission {
  action: string;
  resource: string;
}

// User is an alias for AuthUser to maintain compatibility across shared utilities
export type User = AuthUser;

export interface AuthState extends FeatureAuthState {
  // Legacy aliases
  setAuth?: (user: AuthUser, accessToken: string) => void;
  updateUser?: (user: Partial<AuthUser>) => void;
  setAccessToken?: (token: string) => void;
}

export type { AuthUser, Organization };
