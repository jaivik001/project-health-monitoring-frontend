import { useAuth } from '@/shared/hooks/useAuth';
import {
  useProviders,
  useOrganizationIntegrations,
  useConnectIntegration,
  useDisconnectIntegration,
  useSyncIntegration,
} from '@/features/integrations/api';
import { IntegrationProviderConfig, OrganizationIntegration } from '@/features/integrations/types';
import { getProviderStrategy } from '@/features/integrations/providers';
import { useOrganizationStore } from '@/features/organization/store';
import { useOrganizationStore as useSharedOrganizationStore } from '@/shared/stores/organizationStore';

export function useIntegrationsState() {
  const { user, organization } = useAuth();
  const { currentOrganization } = useOrganizationStore();
  const selectedOrgId = useSharedOrganizationStore((state) => state.selectedOrganizationId);
  const userRole = user?.role || 'DEVELOPER';

  const rawOrgId = currentOrganization?.id || selectedOrgId || organization?.id || user?.organizationId;
  const orgId = Number(rawOrgId) && !isNaN(Number(rawOrgId)) ? Number(rawOrgId) : 1;

  // Authorization checks: Owner has full access, PM/Dev view only, Client no access
  const canManage = ['OWNER', 'SUPER_ADMIN', 'ADMIN'].includes(userRole);
  const isClient = userRole === 'CLIENT';

  const { data: providers = [], isLoading: isLoadingProviders } = useProviders();
  const { data: integrations = [], isLoading: isLoadingIntegrations } =
    useOrganizationIntegrations(orgId);

  const connectMutation = useConnectIntegration(orgId);
  const disconnectMutation = useDisconnectIntegration(orgId);
  const syncMutation = useSyncIntegration();

  const handleConnectProvider = (provider: IntegrationProviderConfig) => {
    const strategy = getProviderStrategy(provider.slug);
    if (!strategy.isSupportedInMvp) return;

    connectMutation.mutate({
      organizationId: orgId,
      providerId: provider.id,
      displayName: `${provider.name} Connection`,
    });
  };

  const handleDisconnectIntegration = (integration: OrganizationIntegration) => {
    disconnectMutation.mutate(integration.id);
  };

  const handleSyncNow = (integration: OrganizationIntegration) => {
    syncMutation.mutate({ integrationId: integration.id });
  };

  const githubIntegration = integrations.find(
    (i: any) =>
      i.providerSlug === 'github' ||
      i.providerId === 1 ||
      i.provider?.slug === 'github' ||
      i.provider?.id === 1
  );

  return {
    userRole,
    canManage,
    isClient,
    providers,
    integrations,
    githubIntegration,
    isLoading: isLoadingProviders || isLoadingIntegrations,
    isConnecting: connectMutation.isPending,
    isDisconnecting: disconnectMutation.isPending,
    isSyncing: syncMutation.isPending,
    handleConnectProvider,
    handleDisconnectIntegration,
    handleSyncNow,
  };
}
