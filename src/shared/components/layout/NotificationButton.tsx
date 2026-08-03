import { Bell } from 'lucide-react';
import { useNotificationStore } from '../../stores/notificationStore';
import { Tooltip } from '../ui/Tooltip';
import { cn } from '../../lib/cn';

export interface NotificationButtonProps {
  className?: string;
  count?: number;
}

export function NotificationButton({ className, count }: NotificationButtonProps) {
  const { unreadCount, toggleDrawer } = useNotificationStore();
  const displayCount = count !== undefined ? count : unreadCount || 3; // Mocked count 3 for MVP

  return (
    <Tooltip content="Notifications" position="bottom">
      <button
        onClick={toggleDrawer}
        className={cn(
          'relative flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200/80 bg-white/80 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800/80 dark:bg-gray-900/80 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200 transition-all select-none',
          className
        )}
        aria-label="View notifications"
      >
        <Bell className="h-4 w-4" />
        {displayCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white shadow-xs dark:bg-brand-500 animate-pulse">
            {displayCount > 99 ? '99+' : displayCount}
          </span>
        )}
      </button>
    </Tooltip>
  );
}
