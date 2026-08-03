import { IntegrationProviderStrategy } from './providerStrategy.contract';

export const clickupProviderStrategy: IntegrationProviderStrategy = {
  slug: 'clickup',
  name: 'ClickUp',
  category: 'PROJECT_MANAGEMENT',
  description: 'Task & Work Management Workspace. Track task statuses, sprint progress, and task completion metrics.',
  isSupportedInMvp: true,
  getOAuthUrlEndpoint: '/integrations/clickup/oauth-url',
  oauthCallbackEndpoint: '/integrations/clickup/oauth-callback',
  getConnectUrl: (organizationId: number | string, redirectUri?: string) => {
    const params = new URLSearchParams({
      organizationId: String(organizationId),
      redirectUri: redirectUri || `${window.location.origin}/integrations/clickup/callback`,
    });
    return `/api/v1/integrations/clickup/oauth-url?${params.toString()}`;
  },
};
