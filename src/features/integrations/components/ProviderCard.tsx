import { ConnectionBadge } from './ConnectionBadge';
import { IntegrationProviderConfig, OrganizationIntegration } from '@/features/integrations/types';
import { formatSyncDate } from '@/features/integrations/utils';
import { Button } from '@/shared/components/ui/Button';
import {
  Github,
  CheckSquare,
  Kanban,
  GitBranch,
  Cloud,
  RefreshCw,
  ArrowRight,
  Unplug,
  Zap,
} from 'lucide-react';

export interface ProviderCardProps {
  provider: IntegrationProviderConfig;
  integration?: OrganizationIntegration | null;
  canManage?: boolean;
  onConnect?: (provider: IntegrationProviderConfig) => void;
  onDisconnect?: (integration: OrganizationIntegration) => void;
  onSyncNow?: (integration: OrganizationIntegration) => void;
  onManage?: (provider: IntegrationProviderConfig) => void;
  isSyncing?: boolean;
}

export function ProviderCard({
  provider,
  integration,
  canManage = true,
  onConnect,
  onDisconnect,
  onSyncNow,
  onManage,
  isSyncing = false,
}: ProviderCardProps) {
  const isConnected = Boolean(integration && integration.status === 'ACTIVE');
  const isSupported =
    provider.isSupportedInMvp ??
    (provider.slug === 'github' || provider.slug === 'clickup' || provider.id === 1 || provider.id === 2);
  const isComingSoon = !isSupported;

  const renderProviderIcon = () => {
    switch (provider.slug) {
      case 'github':
        return <Github className="h-6 w-6 text-gray-900 dark:text-white" />;
      case 'clickup':
        return <CheckSquare className="h-6 w-6 text-purple-600 dark:text-purple-400" />;
      case 'jira':
        return <Kanban className="h-6 w-6 text-blue-600 dark:text-blue-400" />;
      case 'gitlab':
        return <GitBranch className="h-6 w-6 text-orange-600 dark:text-orange-400" />;
      case 'azure-devops':
      default:
        return <Cloud className="h-6 w-6 text-sky-600 dark:text-sky-400" />;
    }
  };

  return (
    <div
      className={`phm-card flex flex-col justify-between p-6 space-y-5 transition-all ${
        isComingSoon
          ? 'opacity-70 bg-gray-50/70 dark:bg-gray-950/40 border-dashed'
          : 'hover:border-brand-300 dark:hover:border-brand-800'
      }`}
    >
      {/* Top Card Header */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800 shadow-2xs border border-gray-200/60 dark:border-gray-700/60">
              {renderProviderIcon()}
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                {provider.name}
              </h3>
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                {provider.category}
              </span>
            </div>
          </div>

          <ConnectionBadge
            status={isComingSoon ? 'COMING_SOON' : isConnected ? 'CONNECTED' : 'NOT_CONNECTED'}
          />
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
          {provider.description}
        </p>
      </div>

      {/* Connection Meta Summary */}
      {!isComingSoon && isConnected && integration && (
        <div className="rounded-xl border border-emerald-200/60 bg-emerald-50/50 p-3 dark:border-emerald-900/40 dark:bg-emerald-950/20 text-xs space-y-1">
          <div className="flex items-center justify-between text-emerald-800 dark:text-emerald-300 font-semibold">
            <span>Status</span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Active Connection
            </span>
          </div>
          <div className="text-[11px] text-gray-500 dark:text-gray-400">
            Last Synced: {formatSyncDate(integration.lastSyncAt)}
          </div>
        </div>
      )}

      {/* Card Actions Footer */}
      <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-2">
        {isComingSoon ? (
          <Button variant="outline" size="sm" disabled className="w-full">
            Coming Soon
          </Button>
        ) : isConnected && integration ? (
          <div className="flex items-center justify-between w-full gap-2">
            <div className="flex items-center gap-1.5">
              {canManage && onSyncNow && (
                <Button
                  variant="outline"
                  size="sm"
                  isLoading={isSyncing}
                  onClick={() => onSyncNow(integration)}
                  leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
                  title="Sync Now"
                >
                  Sync
                </Button>
              )}

              {canManage && onDisconnect && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDisconnect(integration)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                  leftIcon={<Unplug className="h-3.5 w-3.5" />}
                  title="Disconnect Provider"
                >
                  Disconnect
                </Button>
              )}
            </div>

            {onManage && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => onManage(provider)}
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                Manage
              </Button>
            )}
          </div>
        ) : (
          <Button
            variant="primary"
            size="sm"
            disabled={!canManage}
            onClick={() => onConnect && onConnect(provider)}
            className="w-full bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white shadow-md shadow-brand-500/20"
            leftIcon={<Zap className="h-3.5 w-3.5" />}
          >
            Connect Provider
          </Button>
        )}
      </div>
    </div>
  );
}
