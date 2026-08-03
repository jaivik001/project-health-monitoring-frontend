import { IntegrationProviderSlug } from '@/features/integrations/types';

export interface IntegrationProviderStrategy {
  slug: IntegrationProviderSlug;
  name: string;
  category: 'VCS' | 'PROJECT_MANAGEMENT' | 'CI_CD';
  description: string;
  isSupportedInMvp: boolean;
  getOAuthUrlEndpoint: string;
  oauthCallbackEndpoint: string;
  getConnectUrl: (organizationId: number | string, redirectUri?: string) => string;
}
