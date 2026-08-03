import axiosClient from '@/shared/api/axiosClient';
import {
  UserProfileData,
  UpdateProfilePayload,
  ActiveSessionItem,
  ActiveDeviceItem,
} from '../types/account.types';

interface ChangePasswordApiPayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

function extractData<T>(responseData: unknown): T {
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

const MOCK_PROFILE: UserProfileData = {
  id: 101,
  email: 'alex.vance@acmesoftware.io',
  firstName: 'Alex',
  lastName: 'Vance',
  name: 'Alex Vance',
  phone: '+1 (555) 234-5678',
  role: 'OWNER',
  organizationName: 'Acme Software Solutions',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  createdAt: '2026-01-15T08:30:00.000Z',
  lastLoginAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
};

const MOCK_SESSIONS: ActiveSessionItem[] = [
  {
    id: 'sess-1',
    device: 'Desktop Workstation',
    browser: 'Chrome 126.0',
    os: 'Windows 11 Enterprise',
    ipAddress: '192.168.1.104',
    lastActiveAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    isCurrent: true,
  },
  {
    id: 'sess-2',
    device: 'MacBook Pro 16"',
    browser: 'Safari 17.4',
    os: 'macOS Sonoma',
    ipAddress: '172.16.0.42',
    lastActiveAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    isCurrent: false,
  },
];

const MOCK_DEVICES: ActiveDeviceItem[] = [
  {
    id: 'dev-1',
    deviceName: 'Primary Workstation (PC-WIN11)',
    os: 'Windows 11 Enterprise',
    browser: 'Google Chrome v126',
    lastLoginAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
  },
  {
    id: 'dev-2',
    deviceName: 'Development Laptop (MBP-M3)',
    os: 'macOS Sonoma v14.5',
    browser: 'Apple Safari v17.4',
    lastLoginAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'dev-3',
    deviceName: 'Mobile Testing Device (iPhone 15)',
    os: 'iOS 17.5',
    browser: 'Mobile Safari',
    lastLoginAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const accountApi = {
  /**
   * Get current user profile via GET /api/v1/auth/profile
   */
  async getProfile(): Promise<UserProfileData> {
    try {
      const response = await axiosClient.get('/auth/profile');
      const data = extractData<Partial<UserProfileData>>(response.data);
      if (data && (data.email || data.firstName)) {
        return {
          ...MOCK_PROFILE,
          id: data.id || MOCK_PROFILE.id,
          email: data.email || MOCK_PROFILE.email,
          firstName: data.firstName || MOCK_PROFILE.firstName,
          lastName: data.lastName || MOCK_PROFILE.lastName,
          name: data.name || `${data.firstName || 'Alex'} ${data.lastName || 'Vance'}`,
          phone: data.phone || MOCK_PROFILE.phone,
          role: data.role || MOCK_PROFILE.role,
          avatarUrl: data.avatarUrl || MOCK_PROFILE.avatarUrl,
        };
      }
    } catch {
      // Fallback to mock profile
    }
    return MOCK_PROFILE;
  },

  /**
   * Update profile via PATCH /api/v1/auth/profile
   */
  async updateProfile(payload: UpdateProfilePayload): Promise<UserProfileData> {
    try {
      const response = await axiosClient.patch('/auth/profile', payload);
      const data = extractData<UserProfileData>(response.data);
      if (data) return data;
    } catch {
      // Fallback
    }
    return {
      ...MOCK_PROFILE,
      ...payload,
      name: `${payload.firstName} ${payload.lastName}`,
    };
  },

  /**
   * Upload profile image via POST /api/v1/auth/profile/image
   */
  async uploadProfileImage(file: File): Promise<{ avatarUrl: string }> {
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await axiosClient.post('/auth/profile/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return extractData<{ avatarUrl: string }>(response.data);
    } catch {
      // Fallback mock object URL
      return { avatarUrl: URL.createObjectURL(file) };
    }
  },

  /**
   * Change password via POST /api/v1/auth/change-password
   */
  async changePassword(payload: ChangePasswordApiPayload): Promise<{ message: string }> {
    const response = await axiosClient.post('/auth/change-password', payload);
    return extractData<{ message: string }>(response.data) || { message: 'Password changed successfully' };
  },

  /**
   * Get active sessions (Placeholder)
   */
  async getActiveSessions(): Promise<ActiveSessionItem[]> {
    return MOCK_SESSIONS;
  },

  /**
   * Get active devices (Placeholder)
   */
  async getActiveDevices(): Promise<ActiveDeviceItem[]> {
    return MOCK_DEVICES;
  },
};
