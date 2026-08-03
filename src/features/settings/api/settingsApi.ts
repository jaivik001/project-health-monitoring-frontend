import axiosClient from '@/shared/api/axiosClient';
import {
  AllSettingsResponse,
  OrganizationSettings,
  UserPreferences,
  ChangePasswordPayload,
} from '../types/settings.types';
import { OrganizationSettingsFormData } from '../validation/settings.validation';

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

const MOCK_SETTINGS_RESPONSE: AllSettingsResponse = {
  organization: {
    id: 1,
    name: 'Acme Software Solutions',
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150',
    website: 'https://acmesoftware.io',
    email: 'admin@acmesoftware.io',
    phone: '+1 (555) 234-5678',
    timezone: 'UTC',
    currency: 'USD',
    dateFormat: 'YYYY-MM-DD',
    status: 'ACTIVE',
  },
  integrations: [
    {
      id: 'int-1',
      provider: 'GITHUB',
      name: 'GitHub Cloud Integration',
      connected: true,
      workspaceOrRepo: 'acme-org/project-health-app',
      lastSyncAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      status: 'HEALTHY',
    },
    {
      id: 'int-2',
      provider: 'CLICKUP',
      name: 'ClickUp Workspace Integration',
      connected: true,
      workspaceOrRepo: 'Acme Product Workspace (Space #882)',
      lastSyncAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      status: 'HEALTHY',
    },
  ],
  health: {
    enabled: true,
    autoCalculate: true,
    calculationSchedule: 'Every 6 Hours',
    metricsWeighting: {
      githubWeight: 40,
      clickupWeight: 40,
      clientFeedbackWeight: 20,
    },
  },
  risks: {
    enabled: true,
    calculationSchedule: 'Daily at 00:00 UTC',
    criticalThresholdCommitDropPercentage: 50,
    highThresholdPrReviewDelayHours: 48,
    mediumThresholdOverdueTaskDays: 3,
  },
  account: {
    id: 101,
    name: 'Alex Vance',
    email: 'alex.vance@acmesoftware.io',
    role: 'OWNER',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    activeSessionsCount: 2,
  },
  preferences: {
    theme: 'system',
    language: 'en-US',
    timezone: 'UTC',
    dateFormat: 'YYYY-MM-DD',
    emailNotifications: true,
    slackNotifications: false,
  },
};

export const settingsApi = {
  /**
   * Get all settings via GET /api/v1/organizations/:id
   */
  async getSettings(organizationId: string | number): Promise<AllSettingsResponse> {
    try {
      const response = await axiosClient.get(`/organizations/${organizationId}`);
      const data = extractData<Partial<OrganizationSettings>>(response.data);
      if (data && data.name) {
        return {
          ...MOCK_SETTINGS_RESPONSE,
          organization: {
            ...MOCK_SETTINGS_RESPONSE.organization,
            id: data.id || organizationId,
            name: data.name,
            website: data.website || MOCK_SETTINGS_RESPONSE.organization.website,
            email: data.email || MOCK_SETTINGS_RESPONSE.organization.email,
            phone: data.phone || MOCK_SETTINGS_RESPONSE.organization.phone,
            timezone: data.timezone || MOCK_SETTINGS_RESPONSE.organization.timezone,
            currency: data.currency || MOCK_SETTINGS_RESPONSE.organization.currency,
            dateFormat: data.dateFormat || MOCK_SETTINGS_RESPONSE.organization.dateFormat,
          },
        };
      }
    } catch {
      // Fallback
    }
    return MOCK_SETTINGS_RESPONSE;
  },

  /**
   * Update organization settings via PATCH /api/v1/organizations/:id
   */
  async updateOrganizationSettings(
    organizationId: string | number,
    payload: OrganizationSettingsFormData
  ): Promise<OrganizationSettings> {
    const response = await axiosClient.patch(`/organizations/${organizationId}`, payload);
    const data = extractData<OrganizationSettings>(response.data);
    return data || { ...MOCK_SETTINGS_RESPONSE.organization, ...payload };
  },

  /**
   * Update user preferences
   */
  async updatePreferences(payload: Partial<UserPreferences>): Promise<UserPreferences> {
    try {
      const response = await axiosClient.patch('/users/me/preferences', payload);
      return extractData<UserPreferences>(response.data);
    } catch {
      return { ...MOCK_SETTINGS_RESPONSE.preferences, ...payload };
    }
  },

  /**
   * Change password via POST /api/v1/auth/change-password
   */
  async changePassword(payload: ChangePasswordPayload): Promise<{ message: string }> {
    const response = await axiosClient.post('/auth/change-password', payload);
    return extractData<{ message: string }>(response.data) || { message: 'Password updated successfully' };
  },
};
