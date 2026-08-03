import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Activity, X, Building2 } from 'lucide-react';
import { useSidebarStore } from '../../stores/sidebarStore';
import { useAuthStore } from '../../stores/authStore';
import { SidebarItem } from './SidebarItem';
import { OWNER_NAV_ITEMS } from './navConfig';
import { ROUTES } from '../../constants/routes.constants';

export function MobileSidebar() {
  const { mobileOpen, setMobileOpen, close } = useSidebarStore();
  const { organization, user } = useAuthStore();

  const displayRole =
    typeof user?.role === 'object' && user.role !== null
      ? (user.role as { name?: string; slug?: string }).name || (user.role as { slug?: string }).slug || 'OWNER'
      : String(user?.role || 'OWNER');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        close();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, close]);

  if (!mobileOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={close}
      />

      {/* Drawer Container */}
      <div className="fixed inset-y-0 left-0 flex w-72 flex-col bg-white shadow-2xl dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 animate-in slide-in-from-left duration-250">
        {/* Drawer Header */}
        <div className="flex h-16 items-center justify-between border-b border-gray-100 px-4 dark:border-gray-800">
          <Link
            to={ROUTES.PROTECTED.DASHBOARD}
            onClick={close}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-md">
              <Activity className="h-6 w-6" />
            </div>
            <span className="text-base font-bold text-gray-900 dark:text-gray-100">
              Project Health
            </span>
          </Link>
          <button
            onClick={close}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Organization Info */}
        <div className="m-3 rounded-xl bg-gray-50 p-3 border border-gray-200/80 dark:bg-gray-800/40 dark:border-gray-800 flex items-center gap-2.5">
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

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5 p-3 overflow-y-auto">
          {OWNER_NAV_ITEMS.map((item) => (
            <SidebarItem
              key={item.id}
              label={item.label}
              href={item.href}
              icon={item.icon}
              badge={item.badge}
              isCollapsed={false}
              onClick={() => setMobileOpen(false)}
            />
          ))}
        </nav>
      </div>
    </div>
  );
}
