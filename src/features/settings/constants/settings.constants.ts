import { SettingsSectionType } from '../types/settings.types';

export const SETTINGS_QUERY_KEYS = {
  ALL: (orgId: string | number) => ['settings', orgId] as const,
  ORGANIZATION: (orgId: string | number) => ['settings', orgId, 'organization'] as const,
  INTEGRATIONS: (orgId: string | number) => ['settings', orgId, 'integrations'] as const,
  HEALTH: (orgId: string | number) => ['settings', orgId, 'health'] as const,
  RISKS: (orgId: string | number) => ['settings', orgId, 'risks'] as const,
  ACCOUNT: (userId: string | number) => ['settings', 'account', userId] as const,
  PREFERENCES: (userId: string | number) => ['settings', 'preferences', userId] as const,
};

export interface SettingsNavItem {
  id: SettingsSectionType;
  label: string;
  description: string;
  iconName: string;
}

export const SETTINGS_NAV_ITEMS: SettingsNavItem[] = [
  {
    id: 'organization',
    label: 'Organization Settings',
    description: 'Company profile, logo, timezone & currency defaults',
    iconName: 'Building2',
  },
  {
    id: 'integrations',
    label: 'Integration Settings',
    description: 'Manage connected GitHub repositories & ClickUp workspaces',
    iconName: 'Cable',
  },
  {
    id: 'health',
    label: 'Health Engine Settings',
    description: 'Calculation schedules, auto-triggering & metric weights',
    iconName: 'Activity',
  },
  {
    id: 'risks',
    label: 'Risk Engine Settings',
    description: 'Risk calculation frequency & severity threshold levels',
    iconName: 'ShieldAlert',
  },
  {
    id: 'account',
    label: 'Account & Security',
    description: 'Profile information, password changes & active sessions',
    iconName: 'UserCog',
  },
  {
    id: 'preferences',
    label: 'User Preferences',
    description: 'System dark theme, language & locale formatting',
    iconName: 'SlidersHorizontal',
  },
];

export const TIMEZONE_OPTIONS = [
  { label: 'UTC (Coordinated Universal Time)', value: 'UTC' },
  { label: 'EST / EDT (Eastern Time - US & Canada)', value: 'America/New_York' },
  { label: 'PST / PDT (Pacific Time - US & Canada)', value: 'America/Los_Angeles' },
  { label: 'GMT / BST (London, UK)', value: 'Europe/London' },
  { label: 'IST (India Standard Time)', value: 'Asia/Kolkata' },
  { label: 'AEST (Australian Eastern Standard Time)', value: 'Australia/Sydney' },
];

export const CURRENCY_OPTIONS = [
  { label: 'USD ($)', value: 'USD' },
  { label: 'EUR (€)', value: 'EUR' },
  { label: 'GBP (£)', value: 'GBP' },
  { label: 'INR (₹)', value: 'INR' },
  { label: 'CAD ($)', value: 'CAD' },
  { label: 'AUD ($)', value: 'AUD' },
];

export const DATE_FORMAT_OPTIONS = [
  { label: 'YYYY-MM-DD (2026-08-03)', value: 'YYYY-MM-DD' },
  { label: 'MM/DD/YYYY (08/03/2026)', value: 'MM/DD/YYYY' },
  { label: 'DD/MM/YYYY (03/08/2026)', value: 'DD/MM/YYYY' },
  { label: 'MMM DD, YYYY (Aug 03, 2026)', value: 'MMM DD, YYYY' },
];

export const LANGUAGE_OPTIONS = [
  { label: 'English (US)', value: 'en-US' },
  { label: 'Spanish (Español)', value: 'es-ES' },
  { label: 'French (Français)', value: 'fr-FR' },
  { label: 'German (Deutsch)', value: 'de-DE' },
];
