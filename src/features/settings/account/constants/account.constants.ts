import { AccountTabType } from '../types/account.types';

export const ACCOUNT_QUERY_KEYS = {
  PROFILE: ['account', 'profile'] as const,
  SESSIONS: ['account', 'sessions'] as const,
  DEVICES: ['account', 'devices'] as const,
};

export interface AccountTabConfig {
  id: AccountTabType;
  label: string;
  iconName: string;
}

export const ACCOUNT_TABS_CONFIG: AccountTabConfig[] = [
  { id: 'profile', label: 'Profile Information', iconName: 'User' },
  { id: 'security', label: 'Security & Password', iconName: 'Lock' },
  { id: 'preferences', label: 'Preferences', iconName: 'SlidersHorizontal' },
  { id: 'sessions', label: 'Active Sessions', iconName: 'Monitor' },
  { id: 'devices', label: 'Active Devices', iconName: 'Laptop' },
];

export const IMAGE_UPLOAD_CONSTRAINTS = {
  MAX_SIZE_BYTES: 2 * 1024 * 1024, // 2MB
  ACCEPTED_FORMATS: ['image/png', 'image/jpeg', 'image/jpg'],
  ACCEPTED_EXTENSIONS: ['.png', '.jpg', '.jpeg'],
};
