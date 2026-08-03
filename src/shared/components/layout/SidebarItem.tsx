import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Tooltip } from '../ui/Tooltip';
import { cn } from '../../lib/cn';

export interface SidebarItemProps {
  label: string;
  href: string;
  icon: ReactNode;
  badge?: string | number;
  isCollapsed?: boolean;
  onClick?: () => void;
}

export function SidebarItem({
  label,
  href,
  icon,
  badge,
  isCollapsed = false,
  onClick,
}: SidebarItemProps) {
  const location = useLocation();
  const isActive = location.pathname === href || location.pathname.startsWith(`${href}/`);

  const content = (
    <Link
      to={href}
      onClick={onClick}
      className={cn(
        'group flex items-center gap-3.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 select-none',
        isActive
          ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 font-semibold shadow-2xs border border-brand-200/50 dark:border-brand-800/50'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800/60 dark:hover:text-gray-200',
        isCollapsed && 'justify-center px-2.5'
      )}
      aria-current={isActive ? 'page' : undefined}
    >
      <span
        className={cn(
          'shrink-0 transition-transform duration-200 group-hover:scale-110',
          isActive ? 'text-brand-600 dark:text-brand-400' : 'text-gray-400 dark:text-gray-500'
        )}
      >
        {icon}
      </span>

      {!isCollapsed && (
        <span className="flex-1 truncate tracking-tight">{label}</span>
      )}

      {!isCollapsed && badge !== undefined && (
        <span
          className={cn(
            'ml-auto rounded-full px-2 py-0.5 text-xs font-semibold shrink-0',
            isActive
              ? 'bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-200'
              : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
          )}
        >
          {badge}
        </span>
      )}
    </Link>
  );

  if (isCollapsed) {
    return (
      <Tooltip content={label} position="right">
        {content}
      </Tooltip>
    );
  }

  return content;
}
