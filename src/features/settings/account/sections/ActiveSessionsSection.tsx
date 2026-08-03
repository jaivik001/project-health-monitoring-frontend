import { useState, useEffect } from 'react';
import { Monitor, ShieldCheck, LogOut, Laptop, Smartphone } from 'lucide-react';
import { ActiveSessionItem } from '../types/account.types';
import { accountApi } from '../api/accountApi';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';

export function ActiveSessionsSection() {
  const [sessions, setSessions] = useState<ActiveSessionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    accountApi.getActiveSessions().then((res) => {
      setSessions(res);
      setIsLoading(false);
    });
  }, []);

  const formatTimeAgo = (timeStr: string) => {
    try {
      const diffMs = Date.now() - new Date(timeStr).getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 5) return 'Active now';
      if (diffMins < 60) return `${diffMins}m ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      return `${Math.floor(diffHours / 24)}d ago`;
    } catch {
      return timeStr;
    }
  };

  const renderDeviceIcon = (device: string) => {
    if (device.toLowerCase().includes('phone') || device.toLowerCase().includes('mobile')) {
      return <Smartphone className="h-5 w-5 text-gray-500" />;
    }
    if (device.toLowerCase().includes('macbook') || device.toLowerCase().includes('laptop')) {
      return <Laptop className="h-5 w-5 text-purple-500" />;
    }
    return <Monitor className="h-5 w-5 text-blue-500" />;
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-100 dark:border-gray-800 pb-4">
        <h3 className="text-base font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Monitor className="h-5 w-5 text-blue-500" />
          Active Authenticated Sessions
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Review browsers and devices currently signed into your account
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          <div className="h-16 w-full bg-gray-100 dark:bg-gray-800 rounded-xl" />
          <div className="h-16 w-full bg-gray-100 dark:bg-gray-800 rounded-xl" />
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map((sess) => (
            <div
              key={sess.id}
              className="phm-card p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 shrink-0">
                  {renderDeviceIcon(sess.device)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100">{sess.device}</h4>
                    {sess.isCurrent && (
                      <Badge variant="success" size="sm">
                        <ShieldCheck className="h-3 w-3 mr-1" /> Current Session
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5 font-medium">
                    {sess.browser} on {sess.os}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    IP: <span className="font-mono">{sess.ipAddress}</span> • Last active:{' '}
                    <span className="font-semibold text-gray-500">{formatTimeAgo(sess.lastActiveAt)}</span>
                  </p>
                </div>
              </div>

              <div className="shrink-0 w-full sm:w-auto flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={true}
                  className="text-xs gap-1 border-gray-200 dark:border-gray-700 opacity-50 cursor-not-allowed"
                  title="Session termination prepared for future backend API support"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Terminate Session
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
