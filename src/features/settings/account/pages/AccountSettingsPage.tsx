import { AccountTabNav } from '../components/AccountTabNav';
import { useAccountUiStore } from '../stores/accountUiStore';
import { useProfileQuery } from '../hooks/useProfileQuery';
import {
  ProfileSection,
  SecuritySection,
  PreferencesSection,
  ActiveSessionsSection,
  ActiveDevicesSection,
} from '../sections';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';

export function AccountSettingsPage() {
  const activeTab = useAccountUiStore((s) => s.activeTab);
  const profileQuery = useProfileQuery();

  const profile = profileQuery.data;

  const renderTabContent = () => {
    if (profileQuery.isLoading) {
      return (
        <div className="space-y-4 animate-pulse p-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-gray-200 dark:bg-gray-800" />
            <div className="space-y-2 flex-1">
              <div className="h-4 w-1/3 bg-gray-200 dark:bg-gray-800 rounded" />
              <div className="h-3 w-1/4 bg-gray-200 dark:bg-gray-800 rounded" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="h-10 bg-gray-100 dark:bg-gray-800 rounded-lg" />
            <div className="h-10 bg-gray-100 dark:bg-gray-800 rounded-lg" />
          </div>
        </div>
      );
    }

    if (profileQuery.isError || !profile) {
      return (
        <div className="p-8 text-center flex flex-col items-center justify-center space-y-2">
          <AlertCircle className="h-8 w-8 text-red-500" />
          <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">Failed to load user profile</h4>
          <Button variant="outline" size="sm" onClick={() => profileQuery.refetch()} className="gap-1 mt-2 text-xs">
            <RefreshCw className="h-3.5 w-3.5" /> Retry
          </Button>
        </div>
      );
    }

    switch (activeTab) {
      case 'profile':
        return <ProfileSection profile={profile} />;
      case 'security':
        return <SecuritySection />;
      case 'preferences':
        return <PreferencesSection />;
      case 'sessions':
        return <ActiveSessionsSection />;
      case 'devices':
        return <ActiveDevicesSection />;
      default:
        return <ProfileSection profile={profile} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Account Sub-Tabs Header */}
      <AccountTabNav />

      {/* Main Section Content */}
      <div className="pt-2">{renderTabContent()}</div>
    </div>
  );
}
