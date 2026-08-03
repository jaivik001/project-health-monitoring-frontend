import { ReactNode } from 'react';
import {
  Building2,
  Cable,
  Activity,
  ShieldAlert,
  UserCog,
  SlidersHorizontal,
  ChevronRight,
} from 'lucide-react';
import { SettingsSectionType } from '../types/settings.types';
import { SETTINGS_NAV_ITEMS } from '../constants/settings.constants';
import { useSettingsUiStore } from '../stores/settingsUiStore';

export function SettingsSidebarNav() {
  const selectedSection = useSettingsUiStore((s) => s.selectedSection);
  const setSelectedSection = useSettingsUiStore((s) => s.setSelectedSection);

  const renderIcon = (iconName: string): ReactNode => {
    switch (iconName) {
      case 'Building2':
        return <Building2 className="h-4 w-4 shrink-0" />;
      case 'Cable':
        return <Cable className="h-4 w-4 shrink-0" />;
      case 'Activity':
        return <Activity className="h-4 w-4 shrink-0" />;
      case 'ShieldAlert':
        return <ShieldAlert className="h-4 w-4 shrink-0" />;
      case 'UserCog':
        return <UserCog className="h-4 w-4 shrink-0" />;
      case 'SlidersHorizontal':
        return <SlidersHorizontal className="h-4 w-4 shrink-0" />;
      default:
        return <Building2 className="h-4 w-4 shrink-0" />;
    }
  };

  return (
    <div className="w-full lg:w-72 shrink-0 space-y-1">
      {/* Desktop Vertical Sidebar / Mobile Horizontal Tabs */}
      <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1.5 p-1 bg-gray-100/70 dark:bg-gray-900/60 lg:bg-transparent rounded-xl border border-gray-200/60 dark:border-gray-800 lg:border-none">
        {SETTINGS_NAV_ITEMS.map((item) => {
          const isSelected = selectedSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedSection(item.id as SettingsSectionType)}
              className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all shrink-0 ${
                isSelected
                  ? 'bg-white dark:bg-gray-800 text-brand-600 dark:text-brand-400 font-bold shadow-sm border border-gray-200/80 dark:border-gray-700'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`p-2 rounded-lg ${
                    isSelected
                      ? 'bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300'
                      : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                  }`}
                >
                  {renderIcon(item.iconName)}
                </div>
                <div className="hidden lg:block truncate">
                  <div className="text-xs truncate">{item.label}</div>
                  <div className="text-[10px] text-gray-400 font-normal truncate mt-0.5">
                    {item.description}
                  </div>
                </div>
                <span className="lg:hidden text-xs whitespace-nowrap font-medium">{item.label}</span>
              </div>
              <ChevronRight className="hidden lg:block h-4 w-4 text-gray-400 shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
