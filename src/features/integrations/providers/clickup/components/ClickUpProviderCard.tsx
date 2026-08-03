import { CheckSquare, Zap, Unplug, ArrowRight } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { ConnectionBadge } from '@/features/integrations/components/ConnectionBadge';
import { OrganizationIntegration } from '@/features/integrations/types';
import { formatClickUpDate } from '@/features/integrations/providers/clickup/utils';

export interface ClickUpProviderCardProps {
  integration?: OrganizationIntegration | null;
  canManage?: boolean;
  onConnect?: () => void;
  onDisconnect?: () => void;
  onManage?: () => void;
}

export function ClickUpProviderCard({
  integration,
  canManage = true,
  onConnect,
  onDisconnect,
  onManage,
}: ClickUpProviderCardProps) {
  const isConnected = Boolean(integration && integration.status === 'ACTIVE');

  return (
    <div className="phm-card flex flex-col justify-between p-6 space-y-5 hover:border-purple-300 dark:hover:border-purple-800 transition-all">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400 shadow-2xs border border-purple-200/60 dark:border-purple-800/60">
              <CheckSquare className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                ClickUp
              </h3>
              <span className="text-[11px] font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                PROJECT MANAGEMENT
              </span>
            </div>
          </div>

          <ConnectionBadge status={isConnected ? 'CONNECTED' : 'NOT_CONNECTED'} />
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
          Task & Work Management Workspace. Track task statuses, sprint progress, and task completion metrics.
        </p>
      </div>

      {isConnected && integration && (
        <div className="rounded-xl border border-purple-200/60 bg-purple-50/50 p-3 dark:border-purple-900/40 dark:bg-purple-950/20 text-xs space-y-1">
          <div className="flex items-center justify-between text-purple-800 dark:text-purple-300 font-semibold">
            <span>Workspace Status</span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
              Connected
            </span>
          </div>
          <div className="text-[11px] text-gray-500 dark:text-gray-400">
            Last Synced: {formatClickUpDate(integration.lastSyncAt)}
          </div>
        </div>
      )}

      <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-2">
        {isConnected && integration ? (
          <div className="flex items-center justify-between w-full gap-2">
            {canManage && onDisconnect && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onDisconnect}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                leftIcon={<Unplug className="h-3.5 w-3.5" />}
              >
                Disconnect
              </Button>
            )}

            {onManage && (
              <Button
                size="sm"
                onClick={onManage}
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                Manage Provider
              </Button>
            )}
          </div>
        ) : (
          <Button
            variant="primary"
            size="sm"
            disabled={!canManage}
            onClick={onConnect}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20"
            leftIcon={<Zap className="h-3.5 w-3.5" />}
          >
            Connect ClickUp
          </Button>
        )}
      </div>
    </div>
  );
}
