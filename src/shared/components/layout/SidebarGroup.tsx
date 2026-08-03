import { ReactNode, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SidebarItem, SidebarItemProps } from './SidebarItem';
import { cn } from '../../lib/cn';

export interface SidebarGroupProps {
  label: string;
  items: SidebarItemProps[];
  isCollapsed?: boolean;
  defaultExpanded?: boolean;
  icon?: ReactNode;
}

export function SidebarGroup({
  label,
  items,
  isCollapsed = false,
  defaultExpanded = true,
  icon,
}: SidebarGroupProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  if (isCollapsed) {
    return (
      <div className="space-y-1.5 py-1">
        {items.map((item) => (
          <SidebarItem key={item.href} {...item} isCollapsed={true} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-1 py-1">
      {/* Group Accordion Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
      >
        <div className="flex items-center gap-2">
          {icon && <span className="shrink-0">{icon}</span>}
          <span>{label}</span>
        </div>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 transform transition-transform duration-200',
            isExpanded ? 'rotate-0' : '-rotate-90'
          )}
        />
      </button>

      {/* Accordion Content Items */}
      {isExpanded && (
        <div className="space-y-1 pl-2 animate-in fade-in duration-150">
          {items.map((item) => (
            <SidebarItem key={item.href} {...item} isCollapsed={false} />
          ))}
        </div>
      )}
    </div>
  );
}
