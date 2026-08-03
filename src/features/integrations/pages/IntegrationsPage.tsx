import { ShieldAlert } from 'lucide-react';
import { PageHeader } from '@/shared/components/layout/PageHeader';
import { ProviderCard } from '@/features/integrations/components/ProviderCard';
import { useIntegrationsState } from '@/features/integrations/hooks';
import { IntegrationProviderConfig } from '@/features/integrations/types';

export interface IntegrationsPageProps {
  onNavigateToProvider?: (providerSlug: string) => void;
}

export function IntegrationsPage({ onNavigateToProvider }: IntegrationsPageProps) {
  const {
    canManage,
    isClient,
    providers,
    integrations,
    isLoading,
    isSyncing,
    handleConnectProvider,
    handleDisconnectIntegration,
    handleSyncNow,
  } = useIntegrationsState();

  if (isClient) {
    return (
      <div className="phm-card p-12 text-center space-y-3">
        <ShieldAlert className="mx-auto h-10 w-10 text-amber-500 mb-1" />
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          Access Restricted
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
          Client accounts do not have permission to view or manage integration provider settings.
        </p>
      </div>
    );
  }

  const handleManageProvider = (provider: IntegrationProviderConfig) => {
    if (onNavigateToProvider) {
      onNavigateToProvider(provider.slug);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <PageHeader
        title="Integration Workspace"
        description="Connect version control platforms and project management tools to automate health tracking."
      />

      {/* Strategy-Ready Providers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {providers.map((provider) => {
          const integration = integrations.find(
            (i: any) =>
              i.providerSlug === provider.slug ||
              i.providerId === provider.id ||
              i.provider?.slug === provider.slug ||
              i.provider?.id === provider.id
          );

          return (
            <ProviderCard
              key={provider.id || provider.slug}
              provider={provider}
              integration={integration}
              canManage={canManage}
              onConnect={handleConnectProvider}
              onDisconnect={handleDisconnectIntegration}
              onSyncNow={handleSyncNow}
              onManage={handleManageProvider}
              isSyncing={isSyncing}
            />
          );
        })}
      </div>

      {isLoading && (
        <div className="p-8 text-center text-xs text-gray-400 animate-pulse">
          Loading integration providers configuration...
        </div>
      )}
    </div>
  );
}
