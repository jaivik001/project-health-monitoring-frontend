import { useState } from 'react';
import { Github, CheckSquare, RefreshCw, Unplug, CheckCircle2, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { IntegrationSettingsItem } from '../types/settings.types';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';

export interface IntegrationSettingsSectionProps {
  integrations: IntegrationSettingsItem[];
}

export function IntegrationSettingsSection({ integrations }: IntegrationSettingsSectionProps) {
  const [items, setItems] = useState(integrations);

  const formatLastSync = (timeStr?: string) => {
    if (!timeStr) return 'Never';
    try {
      const date = new Date(timeStr);
      return date.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch {
      return timeStr;
    }
  };

  const handleToggleConnect = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextState = !item.connected;
          toast.success(
            nextState
              ? `${item.name} reconnected successfully`
              : `${item.name} disconnected`
          );
          return {
            ...item,
            connected: nextState,
            status: nextState ? 'HEALTHY' : 'DISCONNECTED',
            lastSyncAt: nextState ? new Date().toISOString() : item.lastSyncAt,
          };
        }
        return item;
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-100 dark:border-gray-800 pb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Github className="h-5 w-5 text-gray-900 dark:text-gray-100" />
          Integration Settings
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Manage third-party code repository and project management workspace sync connections
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="phm-card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 shrink-0">
                {item.provider === 'GITHUB' ? (
                  <Github className="h-6 w-6" />
                ) : (
                  <CheckSquare className="h-6 w-6 text-purple-500" />
                )}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">{item.name}</h3>
                  <Badge variant={item.connected ? 'success' : 'neutral'} size="sm">
                    {item.connected ? (
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Connected
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> Disconnected
                      </span>
                    )}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 font-mono font-medium">
                  {item.workspaceOrRepo || 'No workspace mapped'}
                </p>
                <p className="text-[11px] text-gray-400">
                  Last Sync: <span className="font-semibold">{formatLastSync(item.lastSyncAt)}</span>
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
              {item.connected ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleToggleConnect(item.id)}
                    className="text-xs gap-1 border-gray-200 dark:border-gray-700"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Reconnect
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleToggleConnect(item.id)}
                    className="text-xs gap-1"
                  >
                    <Unplug className="h-3.5 w-3.5" /> Disconnect
                  </Button>
                </>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleToggleConnect(item.id)}
                  className="text-xs gap-1"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Connect Provider
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
