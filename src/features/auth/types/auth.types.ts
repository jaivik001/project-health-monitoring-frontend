import { UserRole } from '../../../shared/types/auth.types';
import { Organization } from '../../organization/types/organization.types';

export type { Organization };

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  role: UserRole;
  organizationId?: string;
  permissions?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  accessToken: string;
  tokenType?: string;
  expiresIn?: number;
  user?: AuthUser;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
  confirmPassword?: string;
}

export interface AuthState {
  accessToken: string | null;
  user: AuthUser | null;
  organization: Organization | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: AuthUser, organization?: Organization | null) => void;
  logout: () => Promise<void>;
  setUser: (user: AuthUser) => void;
  setOrganization: (organization: Organization | null) => void;
  clearSession: () => void;
  setLoading: (loading: boolean) => void;
}
