import { IntegrationProviderStrategy } from './providerStrategy.contract';

export const githubProviderStrategy: IntegrationProviderStrategy = {
  slug: 'github',
  name: 'GitHub',
  category: 'VCS',
  description: 'Version Control & Code Activity Monitor. Sync commits, pull requests, and repository activity.',
  isSupportedInMvp: true,
  getOAuthUrlEndpoint: '/integrations/oauth-url',
  oauthCallbackEndpoint: '/integrations/oauth-callback',
  getConnectUrl: (organizationId: number | string, redirectUri?: string) => {
    const params = new URLSearchParams({
      organizationId: String(organizationId),
      redirectUri: redirectUri || `${window.location.origin}/integrations/github/callback`,
    });
    return `/api/v1/integrations/oauth-url?${params.toString()}`;
  },
};
