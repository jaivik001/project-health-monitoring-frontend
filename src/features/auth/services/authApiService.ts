import axiosClient from '../../../shared/api/axiosClient';
import { API_ENDPOINTS } from '../../../shared/constants/api.constants';
import { UserRole } from '../../../shared/types/auth.types';
import {
  AuthUser,
  ForgotPasswordPayload,
  LoginCredentials,
  LoginResponse,
  ResetPasswordPayload,
} from '../types/auth.types';

/**
 * Extracts payload data gracefully across NestJS ResponseHandler ({ result, message }),
 * standard REST envelopes ({ data, message }), or direct responses.
 */
function extractResponseData<T>(responseData: unknown): T {
  if (!responseData || typeof responseData !== 'object') {
    return responseData as T;
  }

  const obj = responseData as Record<string, unknown>;

  if ('result' in obj && obj.result !== undefined && obj.result !== null) {
    return obj.result as T;
  }

  if ('data' in obj && obj.data !== undefined && obj.data !== null) {
    return obj.data as T;
  }

  return responseData as T;
}

/**
 * Normalizes user object fields (e.g. converting nested role object {id, name, slug} into string enum)
 */
function normalizeUser(rawUser: unknown): AuthUser {
  if (!rawUser || typeof rawUser !== 'object') {
    return rawUser as AuthUser;
  }

  const userObj = { ...(rawUser as Record<string, unknown>) };

  // Normalize name, firstName, and lastName safely
  const rawName = typeof userObj.name === 'string' && userObj.name !== 'undefined' ? userObj.name.trim() : '';
  const rawFirstName = typeof userObj.firstName === 'string' && userObj.firstName !== 'undefined' ? userObj.firstName.trim() : '';
  const rawLastName = typeof userObj.lastName === 'string' && userObj.lastName !== 'undefined' ? userObj.lastName.trim() : '';

  if (rawName && (!rawFirstName || rawFirstName === 'undefined')) {
    const parts = rawName.split(' ');
    userObj.firstName = parts[0] || '';
    userObj.lastName = parts.slice(1).join(' ') || '';
  } else {
    userObj.firstName = rawFirstName;
    userObj.lastName = rawLastName;
  }

  if (typeof userObj.email === 'string' && !userObj.email.includes('undefined')) {
    userObj.email = userObj.email.trim();
  }

  let roleStr: UserRole = 'OWNER';
  if (userObj.role) {
    if (typeof userObj.role === 'string') {
      roleStr = userObj.role.toUpperCase() as UserRole;
    } else if (typeof userObj.role === 'object' && userObj.role !== null) {
      const roleObj = userObj.role as { slug?: string; name?: string };
      const slugOrName = roleObj.slug || roleObj.name || 'OWNER';
      roleStr = String(slugOrName).toUpperCase() as UserRole;
    }
  }

  userObj.role = roleStr;
  return userObj as unknown as AuthUser;
}

export const authApiService = {
  /**
   * Authenticate user credentials and return access token
   */
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await axiosClient.post(API_ENDPOINTS.AUTH.LOGIN, {
      identifier: credentials.email,
      password: credentials.password,
    });

    const payload = extractResponseData<Record<string, unknown>>(response.data);
    
    // Normalize access token key from token or accessToken
    const accessToken =
      typeof payload === 'object' && payload !== null
        ? String(payload.accessToken || payload.token || '')
        : '';

    const user = payload?.user ? normalizeUser(payload.user) : undefined;

    return {
      accessToken,
      user,
    };
  },

  /**
   * Fetch current authenticated user's profile
   */
  async getProfile(): Promise<AuthUser> {
    try {
      const response = await axiosClient.get(API_ENDPOINTS.AUTH.PROFILE);
      const rawUser = extractResponseData<unknown>(response.data);
      return normalizeUser(rawUser);
    } catch {
      // Fallback to /auth/me if /users/profile endpoint returns 404
      const response = await axiosClient.get(API_ENDPOINTS.AUTH.ME);
      const rawUser = extractResponseData<unknown>(response.data);
      return normalizeUser(rawUser);
    }
  },

  /**
   * Send password reset email request
   */
  async forgotPassword(payload: ForgotPasswordPayload): Promise<void> {
    try {
      await axiosClient.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, payload);
    } catch {
      // Fallback to /forgot-password
      await axiosClient.post('/forgot-password', payload);
    }
  },

  /**
   * Reset user password using token
   */
  async resetPassword(payload: ResetPasswordPayload): Promise<void> {
    try {
      await axiosClient.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
        passwordResetToken: payload.token,
        password: payload.password,
      });
    } catch {
      await axiosClient.post('/reset-password', {
        token: payload.token,
        password: payload.password,
      });
    }
  },

  /**
   * Terminate user session
   */
  async logout(): Promise<void> {
    try {
      await axiosClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch {
      try {
        await axiosClient.post('/user/logout');
      } catch {
        // Ignore network errors on logout to ensure client session cleans up
      }
    }
  },
};
