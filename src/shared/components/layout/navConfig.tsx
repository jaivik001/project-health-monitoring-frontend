import { ReactNode } from 'react';
import {
  LayoutDashboard,
  Building2,
  FolderKanban,
  Zap,
  BarChart3,
  Bell,
  Settings,
  UserCheck,
  HeartPulse,
} from 'lucide-react';
import { ROUTES } from '../../constants/routes.constants';
import { UserRole } from '../../types/auth.types';

export interface NavItemConfig {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
  badge?: string | number;
  roles?: UserRole[];
}

export interface NavGroupConfig {
  id: string;
  label: string;
  items: NavItemConfig[];
  roles?: UserRole[];
}

/**
 * Role-Based Navigation Configuration
 * Optimized for Owner / SuperAdmin with extensions for Manager, Developer, and Client roles.
 */
export const OWNER_NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: ROUTES.PROTECTED.DASHBOARD,
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    id: 'organization',
    label: 'Organization',
    href: ROUTES.PROTECTED.ORGANIZATION,
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    id: 'projects',
    label: 'Projects',
    href: ROUTES.PROTECTED.PROJECTS,
    icon: <FolderKanban className="h-5 w-5" />,
  },
  {
    id: 'integrations',
    label: 'Integrations',
    href: ROUTES.PROTECTED.INTEGRATIONS,
    icon: <Zap className="h-5 w-5" />,
  },
  {
    id: 'reports',
    label: 'Reports',
    href: ROUTES.PROTECTED.REPORTS,
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    href: ROUTES.PROTECTED.NOTIFICATIONS,
    icon: <Bell className="h-5 w-5" />,
  },
  {
    id: 'settings',
    label: 'Settings',
    href: ROUTES.PROTECTED.SETTINGS,
    icon: <Settings className="h-5 w-5" />,
  },
];

/**
 * Nested Group Example Config (Prepared for Permission-based navigation)
 */
export const ADVANCED_NAV_GROUPS: NavGroupConfig[] = [
  {
    id: 'main',
    label: 'Core Workspaces',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        href: ROUTES.PROTECTED.DASHBOARD,
        icon: <LayoutDashboard className="h-5 w-5" />,
      },
      {
        id: 'organization',
        label: 'Organization',
        href: ROUTES.PROTECTED.ORGANIZATION,
        icon: <Building2 className="h-5 w-5" />,
      },
      {
        id: 'projects',
        label: 'Projects',
        href: ROUTES.PROTECTED.PROJECTS,
        icon: <FolderKanban className="h-5 w-5" />,
      },
    ],
  },
  {
    id: 'analytics',
    label: 'Health & Insights',
    items: [
      {
        id: 'health',
        label: 'Health Scorecards',
        href: ROUTES.PROTECTED.HEALTH,
        icon: <HeartPulse className="h-5 w-5" />,
      },
      {
        id: 'reports',
        label: 'Reports',
        href: ROUTES.PROTECTED.REPORTS,
        icon: <BarChart3 className="h-5 w-5" />,
      },
      {
        id: 'integrations',
        label: 'Integrations',
        href: ROUTES.PROTECTED.INTEGRATIONS,
        icon: <Zap className="h-5 w-5" />,
      },
    ],
  },
  {
    id: 'account',
    label: 'System & Account',
    items: [
      {
        id: 'notifications',
        label: 'Notifications',
        href: ROUTES.PROTECTED.NOTIFICATIONS,
        icon: <Bell className="h-5 w-5" />,
      },
      {
        id: 'settings',
        label: 'Settings',
        href: ROUTES.PROTECTED.SETTINGS,
        icon: <Settings className="h-5 w-5" />,
      },
      {
        id: 'profile',
        label: 'My Profile',
        href: ROUTES.PROTECTED.PROFILE,
        icon: <UserCheck className="h-5 w-5" />,
      },
    ],
  },
];

/**
 * Filter Navigation Menu items based on User Role
 */
export function getNavItemsForRole(role?: UserRole): NavItemConfig[] {
  if (!role) return OWNER_NAV_ITEMS;

  switch (role) {
    case 'ADMIN':
    case 'MANAGER':
      return OWNER_NAV_ITEMS;
    case 'DEVELOPER':
      return OWNER_NAV_ITEMS.filter((item) =>
        ['dashboard', 'projects', 'integrations', 'notifications', 'settings'].includes(item.id)
      );
    case 'CLIENT':
      return OWNER_NAV_ITEMS.filter((item) =>
        ['dashboard', 'projects', 'reports', 'notifications'].includes(item.id)
      );
    default:
      return OWNER_NAV_ITEMS;
  }
}
