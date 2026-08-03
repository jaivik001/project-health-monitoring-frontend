import { useLocation } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';
import { useSidebarStore } from '../../stores/sidebarStore';
import { Breadcrumb } from '../navigation/Breadcrumb';
import { ThemeToggle } from './ThemeToggle';
import { NotificationButton } from './NotificationButton';
import { UserMenu } from './UserMenu';

export function Header() {
  const location = useLocation();
  const { setMobileOpen } = useSidebarStore();

  // Automatically derive breadcrumbs from URL pathname
  const getBreadcrumbs = () => {
    const segments = location.pathname.split('/').filter(Boolean);
    return segments.map((seg, idx) => {
      const href = '/' + segments.slice(0, idx + 1).join('/');
      const label = seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' ');
      return { label, href };
    });
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/80 px-4 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/80 sm:px-6 transition-colors">
      {/* Left Area: Mobile Drawer Toggle & Auto Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden rounded-xl p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
          aria-label="Open mobile navigation drawer"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Breadcrumb items={getBreadcrumbs()} />
      </div>

      {/* Right Area: Search Placeholder, Theme Toggle, Notifications, User Menu */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Search UI Placeholder */}
        <div className="hidden sm:flex items-center gap-2 rounded-xl border border-gray-200/80 bg-gray-50 px-3 py-1.5 text-xs text-gray-400 dark:border-gray-800/80 dark:bg-gray-950 transition-colors hover:border-gray-300 dark:hover:border-gray-700 cursor-pointer select-none">
          <Search className="h-3.5 w-3.5" />
          <span>Search projects, members...</span>
          <kbd className="ml-2 rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-gray-500 shadow-2xs dark:bg-gray-800 dark:text-gray-400 border border-gray-200 dark:border-gray-700">
            ⌘K
          </kbd>
        </div>

        {/* Notification Bell */}
        <NotificationButton />

        {/* Theme Toggle */}
        <ThemeToggle />

        <div className="h-6 w-px bg-gray-200 dark:bg-gray-800 mx-0.5" />

        {/* User Dropdown */}
        <UserMenu />
      </div>
    </header>
  );
}
