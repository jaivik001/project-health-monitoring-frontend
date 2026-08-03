import { useState, useEffect } from 'react';
import { Laptop, Smartphone, Monitor } from 'lucide-react';
import { ActiveDeviceItem } from '../types/account.types';
import { accountApi } from '../api/accountApi';

export function ActiveDevicesSection() {
  const [devices, setDevices] = useState<ActiveDeviceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    accountApi.getActiveDevices().then((res) => {
      setDevices(res);
      setIsLoading(false);
    });
  }, []);

  const formatDate = (timeStr: string) => {
    try {
      const date = new Date(timeStr);
      return date.toLocaleString([], {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return timeStr;
    }
  };

  const renderIcon = (deviceName: string) => {
    if (deviceName.toLowerCase().includes('iphone') || deviceName.toLowerCase().includes('mobile')) {
      return <Smartphone className="h-5 w-5 text-amber-500" />;
    }
    if (deviceName.toLowerCase().includes('laptop') || deviceName.toLowerCase().includes('mbp')) {
      return <Laptop className="h-5 w-5 text-purple-500" />;
    }
    return <Monitor className="h-5 w-5 text-blue-500" />;
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-100 dark:border-gray-800 pb-4">
        <h3 className="text-base font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Laptop className="h-5 w-5 text-purple-500" />
          Active Registered Devices
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Authorized hardware hardware and browser profiles associated with your account
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          <div className="h-16 w-full bg-gray-100 dark:bg-gray-800 rounded-xl" />
          <div className="h-16 w-full bg-gray-100 dark:bg-gray-800 rounded-xl" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {devices.map((dev) => (
            <div key={dev.id} className="phm-card p-4 flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 shrink-0">
                {renderIcon(dev.deviceName)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 truncate">
                  {dev.deviceName}
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-300 font-medium mt-0.5">
                  {dev.os} • {dev.browser}
                </p>
                <p className="text-[10px] text-gray-400 mt-1">
                  Last login: <span className="font-semibold text-gray-600 dark:text-gray-300">{formatDate(dev.lastLoginAt)}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
