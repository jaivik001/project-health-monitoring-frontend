import { ReactNode } from 'react';
import { User, Lock, SlidersHorizontal, Monitor, Laptop } from 'lucide-react';
import { AccountTabType } from '../types/account.types';
import { ACCOUNT_TABS_CONFIG } from '../constants/account.constants';
import { useAccountUiStore } from '../stores/accountUiStore';

export function AccountTabNav() {
  const activeTab = useAccountUiStore((s) => s.activeTab);
  const setActiveTab = useAccountUiStore((s) => s.setActiveTab);

  const renderIcon = (iconName: string): ReactNode => {
    switch (iconName) {
      case 'User':
        return <User className="h-3.5 w-3.5" />;
      case 'Lock':
        return <Lock className="h-3.5 w-3.5" />;
      case 'SlidersHorizontal':
        return <SlidersHorizontal className="h-3.5 w-3.5" />;
      case 'Monitor':
        return <Monitor className="h-3.5 w-3.5" />;
      case 'Laptop':
        return <Laptop className="h-3.5 w-3.5" />;
      default:
        return <User className="h-3.5 w-3.5" />;
    }
  };

  return (
    <div className="flex items-center gap-1 overflow-x-auto p-1 rounded-xl bg-gray-100/70 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700 text-xs font-semibold">
      {ACCOUNT_TABS_CONFIG.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as AccountTabType)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all shrink-0 ${
              isActive
                ? 'bg-white dark:bg-gray-900 text-brand-600 dark:text-brand-400 shadow-sm border border-gray-200/60 dark:border-gray-700 font-bold'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            {renderIcon(tab.iconName)}
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
