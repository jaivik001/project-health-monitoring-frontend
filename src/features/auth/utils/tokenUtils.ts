import { storage } from '../../../shared/utils/storage';
import { AUTH_STORAGE_KEYS } from '../constants/auth.constants';

/**
 * Token management utility designed for access-token flow
 * with future extension hooks for refresh-token rotation.
 */
export const tokenUtils = {
  getAccessToken(): string | null {
    return storage.get<string>(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
  },

  setAccessToken(token: string): void {
    storage.set(AUTH_STORAGE_KEYS.ACCESS_TOKEN, token);
  },

  removeAccessToken(): void {
    storage.remove(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
  },

  hasValidToken(): boolean {
    const token = this.getAccessToken();
    return Boolean(token && token.trim().length > 0);
  },

  clearAllAuthStorage(): void {
    storage.remove(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
    storage.remove(AUTH_STORAGE_KEYS.USER);
    storage.remove(AUTH_STORAGE_KEYS.ORGANIZATION);
  },
};
