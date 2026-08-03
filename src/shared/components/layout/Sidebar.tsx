import { Link } from 'react-router-dom';
import { Activity, ChevronLeft, ChevronRight, Building2 } from 'lucide-react';
import { useSidebarStore } from '../../stores/sidebarStore';
import { useAuthStore } from '../../stores/authStore';
import { SidebarItem } from './SidebarItem';
import { OWNER_NAV_ITEMS } from './navConfig';
import { ROUTES } from '../../constants/routes.constants';
import { cn } from '../../lib/cn';

export function Sidebar() {
  const { collapsed, toggle } = useSidebarStore();
  const { organization, user } = useAuthStore();

  const displayRole =
    typeof user?.role === 'object' && user.role !== null
      ? (user.role as { name?: string; slug?: string }).name || (user.role as { slug?: string }).slug || 'OWNER'
      : String(user?.role || 'OWNER');

  return (
    <aside
      className={cn(
        'relative hidden lg:flex flex-col border-r border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 ease-in-out shrink-0 select-none z-30',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-gray-100 dark:border-gray-800">
        <Link
          to={ROUTES.PROTECTED.DASHBOARD}
          className="flex items-center gap-3 overflow-hidden"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-md shadow-brand-500/20">
            <Activity className="h-6 w-6" />
          </div>
          {!collapsed && (
            <div className="flex flex-col truncate">
              <span className="text-base font-bold tracking-tight text-gray-900 dark:text-gray-100 truncate">
                Project Health
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                SaaS Enterprise
              </span>
            </div>
          )}
        </Link>

        {/* Collapse / Expand Toggle Button */}
        <button
          onClick={toggle}
          className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-200 transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Active Organization Context Badge */}
      {!collapsed && (
        <div className="mx-3 mt-3 rounded-xl bg-gray-50 p-2.5 border border-gray-200/80 dark:bg-gray-800/40 dark:border-gray-800 flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300 font-bold text-xs shrink-0">
            <Building2 className="h-3.5 w-3.5" />
          </div>
          <div className="flex flex-col truncate">
            <span className="text-xs font-semibold text-gray-900 dark:text-gray-100 truncate">
              {organization?.name || 'Acme SaaS Corp'}
            </span>
            <span className="text-[10px] text-gray-500 dark:text-gray-400">
              Role: <strong className="font-semibold uppercase">{displayRole}</strong>
            </span>
          </div>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1.5 p-3 overflow-y-auto">
        {OWNER_NAV_ITEMS.map((item) => (
          <SidebarItem
            key={item.id}
            label={item.label}
            href={item.href}
            icon={item.icon}
            badge={item.badge}
            isCollapsed={collapsed}
          />
        ))}
      </nav>

      {/* Footer System Status */}
      {!collapsed && (
        <div className="border-t border-gray-100 p-4 dark:border-gray-800">
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="truncate">System Status: <strong className="font-medium text-gray-700 dark:text-gray-300">Healthy</strong></span>
          </div>
        </div>
      )}
    </aside>
  );
}
