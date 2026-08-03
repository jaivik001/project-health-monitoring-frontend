import { create } from 'zustand';
import { AuthState, AuthUser, Organization } from '../types/auth.types';
import { AUTH_STORAGE_KEYS } from '../constants/auth.constants';
import { storage } from '../../../shared/utils/storage';
import { tokenUtils } from '../utils/tokenUtils';

export const useAuthStore = create<AuthState>((set, get) => {
  // Restore initial state from localStorage safely
  const initialToken = tokenUtils.getAccessToken();
  const initialUser = storage.get<AuthUser>(AUTH_STORAGE_KEYS.USER);
  const initialOrg = storage.get<Organization>(AUTH_STORAGE_KEYS.ORGANIZATION);

  return {
    accessToken: initialToken,
    user: initialUser,
    organization: initialOrg,
    isAuthenticated: Boolean(initialToken && initialUser),
    isLoading: false,

    login: (token: string, user: AuthUser, organization: Organization | null = null) => {
      tokenUtils.setAccessToken(token);
      storage.set(AUTH_STORAGE_KEYS.USER, user);
      if (organization) {
        storage.set(AUTH_STORAGE_KEYS.ORGANIZATION, organization);
      }
      set({
        accessToken: token,
        user,
        organization: organization || user.organizationId ? { id: user.organizationId!, name: 'Default Organization', slug: 'default' } : null,
        isAuthenticated: true,
        isLoading: false,
      });
    },

    setUser: (user: AuthUser) => {
      storage.set(AUTH_STORAGE_KEYS.USER, user);
      set({ user });
    },

    setOrganization: (organization: Organization | null) => {
      if (organization) {
        storage.set(AUTH_STORAGE_KEYS.ORGANIZATION, organization);
      } else {
        storage.remove(AUTH_STORAGE_KEYS.ORGANIZATION);
      }
      set({ organization });
    },

    setLoading: (isLoading: boolean) => {
      set({ isLoading });
    },

    clearSession: () => {
      tokenUtils.clearAllAuthStorage();
      set({
        accessToken: null,
        user: null,
        organization: null,
        isAuthenticated: false,
        isLoading: false,
      });
    },

    logout: async () => {
      get().clearSession();
    },
  };
});
