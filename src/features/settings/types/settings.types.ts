export type SettingsSectionType =
  | 'organization'
  | 'integrations'
  | 'health'
  | 'risks'
  | 'account'
  | 'preferences';

export interface OrganizationSettings {
  id: string | number;
  name: string;
  logoUrl?: string;
  website?: string;
  email?: string;
  phone?: string;
  timezone: string;
  currency: string;
  dateFormat: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IntegrationSettingsItem {
  id: string;
  provider: 'GITHUB' | 'CLICKUP';
  name: string;
  connected: boolean;
  workspaceOrRepo?: string;
  lastSyncAt?: string;
  status: 'HEALTHY' | 'SYNCING' | 'ERROR' | 'DISCONNECTED';
}

export interface HealthEngineSettings {
  enabled: boolean;
  autoCalculate: boolean;
  calculationSchedule: string;
  metricsWeighting: {
    githubWeight: number;
    clickupWeight: number;
    clientFeedbackWeight: number;
  };
}

export interface RiskEngineSettings {
  enabled: boolean;
  calculationSchedule: string;
  criticalThresholdCommitDropPercentage: number;
  highThresholdPrReviewDelayHours: number;
  mediumThresholdOverdueTaskDays: number;
}

export interface AccountSettings {
  id: string | number;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
  activeSessionsCount: number;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  language: string;
  timezone: string;
  dateFormat: string;
  emailNotifications: boolean;
  slackNotifications: boolean;
}

export interface AllSettingsResponse {
  organization: OrganizationSettings;
  integrations: IntegrationSettingsItem[];
  health: HealthEngineSettings;
  risks: RiskEngineSettings;
  account: AccountSettings;
  preferences: UserPreferences;
}

export interface ChangePasswordPayload {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}
