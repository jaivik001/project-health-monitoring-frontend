import { User as UserIcon, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { Avatar } from '../ui/Avatar';
import { Dropdown } from '../ui/Dropdown';
import { ROUTES } from '../../constants/routes.constants';

export function UserMenu() {
  const navigate = useNavigate();
  const { user, organization, logout } = useAuthStore();

  if (!user) return null;

  const nameParts = [user.firstName, user.lastName]
    .filter((part): part is string => Boolean(part) && part !== 'undefined' && part !== 'null');

  const rawName = (user as { name?: string }).name;

  const displayName =
    (nameParts.length > 0 ? nameParts.join(' ') : '') ||
    (rawName && rawName !== 'undefined' ? rawName : '') ||
    (user.email ? user.email.split('@')[0] : 'User');

  const menuItems = [
    {
      label: 'My Profile',
      onClick: () => navigate(ROUTES.PROTECTED.PROFILE),
      icon: <UserIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />,
    },
    {
      label: 'Workspace Settings',
      onClick: () => navigate(ROUTES.PROTECTED.SETTINGS),
      icon: <Settings className="h-4 w-4 text-gray-500 dark:text-gray-400" />,
    },
    {
      label: 'Sign Out',
      onClick: () => {
        logout();
        navigate(ROUTES.PUBLIC.LOGIN, { replace: true });
      },
      icon: <LogOut className="h-4 w-4 text-red-500" />,
      danger: true,
    },
  ];

  return (
    <Dropdown
      align="right"
      items={menuItems}
      trigger={
        <button
          type="button"
          className="flex items-center gap-2.5 rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 select-none"
          aria-label="User account menu"
        >
          <Avatar src={user.avatarUrl} name={displayName} size="sm" />
          <div className="hidden md:flex flex-col text-left truncate max-w-[120px]">
            <span className="text-xs font-semibold text-gray-900 dark:text-gray-100 truncate">
              {displayName}
            </span>
            <span className="text-[10px] text-gray-500 dark:text-gray-400 truncate">
              {organization?.name || 'Acme Corp'}
            </span>
          </div>
        </button>
      }
    />
  );
}
