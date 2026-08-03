import { IntegrationProviderSlug } from '@/features/integrations/types';
import { IntegrationProviderStrategy } from './providerStrategy.contract';
import { githubProviderStrategy } from './githubProvider.strategy';
import { clickupProviderStrategy } from './clickupProvider.strategy';

const providerStrategies: Record<IntegrationProviderSlug, IntegrationProviderStrategy> = {
  github: githubProviderStrategy,
  clickup: clickupProviderStrategy,
  jira: {
    slug: 'jira',
    name: 'Jira',
    category: 'PROJECT_MANAGEMENT',
    description: 'Agile Issue & Sprint Tracking. Sync Jira issues, epic progress, and release cycles.',
    isSupportedInMvp: false,
    getOAuthUrlEndpoint: '/integrations/jira/oauth-url',
    oauthCallbackEndpoint: '/integrations/jira/oauth-callback',
    getConnectUrl: () => '#',
  },
  gitlab: {
    slug: 'gitlab',
    name: 'GitLab',
    category: 'VCS',
    description: 'Git Repository & CI/CD Pipelines. Monitor merge requests and build pipelines.',
    isSupportedInMvp: false,
    getOAuthUrlEndpoint: '/integrations/gitlab/oauth-url',
    oauthCallbackEndpoint: '/integrations/gitlab/oauth-callback',
    getConnectUrl: () => '#',
  },
  'azure-devops': {
    slug: 'azure-devops',
    name: 'Azure DevOps',
    category: 'VCS',
    description: 'Microsoft Azure Repos & Pipelines. Sync Azure boards and repository commits.',
    isSupportedInMvp: false,
    getOAuthUrlEndpoint: '/integrations/azure/oauth-url',
    oauthCallbackEndpoint: '/integrations/azure/oauth-callback',
    getConnectUrl: () => '#',
  },
};

export function getProviderStrategy(slug: IntegrationProviderSlug): IntegrationProviderStrategy {
  return providerStrategies[slug] || providerStrategies.github;
}
