export type AccountTabType = 'profile' | 'security' | 'preferences' | 'sessions' | 'devices';

export interface UserProfileData {
  id: string | number;
  email: string;
  firstName: string;
  lastName: string;
  name?: string;
  phone?: string;
  role: string;
  organizationName?: string;
  avatarUrl?: string;
  createdAt?: string;
  lastLoginAt?: string;
}

export interface ActiveSessionItem {
  id: string;
  device: string;
  browser: string;
  os: string;
  ipAddress: string;
  lastActiveAt: string;
  isCurrent: boolean;
}

export interface ActiveDeviceItem {
  id: string;
  deviceName: string;
  os: string;
  browser: string;
  lastLoginAt: string;
}

export interface UpdateProfilePayload {
  firstName: string;
  lastName: string;
  phone?: string;
  avatarUrl?: string;
}
