import { useParams } from 'react-router-dom';
import { Settings, AlertCircle, RefreshCw } from 'lucide-react';
import { PageContainer } from '@/shared/components/layout/PageContainer';
import { useAuthStore } from '@/shared/stores/authStore';
import { useSettingsUiStore } from '../stores/settingsUiStore';
import { useSettingsQuery } from '../hooks/useSettingsQuery';
import { SettingsSidebarNav } from '../components/SettingsSidebarNav';
import { UnsavedChangesBar } from '../components/UnsavedChangesBar';
import {
  OrganizationSettingsSection,
  IntegrationSettingsSection,
  HealthSettingsSection,
  RiskSettingsSection,
  AccountSettingsSection,
  PreferencesSection,
} from '../sections';
import { Button } from '@/shared/components/ui/Button';

export interface SettingsPageProps {
  organizationId?: string | number;
}

export function SettingsPage({ organizationId: propOrgId }: SettingsPageProps) {
  const { id: paramId } = useParams();
  const authUser = useAuthStore((s) => s.user);
  const organizationId = propOrgId || paramId || authUser?.organizationId || '1';

  const selectedSection = useSettingsUiStore((s) => s.selectedSection);
  const settingsQuery = useSettingsQuery(organizationId);

  const data = settingsQuery.data;

  const renderSectionContent = () => {
    if (settingsQuery.isLoading) {
      return (
        <div className="phm-card p-6 space-y-4 animate-pulse">
          <div className="h-6 w-1/3 bg-gray-200 dark:bg-gray-800 rounded" />
          <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-800 rounded" />
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="h-10 bg-gray-100 dark:bg-gray-800 rounded-lg" />
            <div className="h-10 bg-gray-100 dark:bg-gray-800 rounded-lg" />
            <div className="h-10 bg-gray-100 dark:bg-gray-800 rounded-lg" />
            <div className="h-10 bg-gray-100 dark:bg-gray-800 rounded-lg" />
          </div>
        </div>
      );
    }

    if (settingsQuery.isError || !data) {
      return (
        <div className="phm-card p-8 flex flex-col items-center justify-center text-center space-y-3">
          <AlertCircle className="h-10 w-10 text-red-500" />
          <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
            Failed to Load Settings
          </h3>
          <p className="text-xs text-gray-500 max-w-sm">
            Could not retrieve workspace configuration settings from backend API endpoints.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => settingsQuery.refetch()}
            className="gap-1.5 mt-2 text-xs"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Retry Loading
          </Button>
        </div>
      );
    }

    switch (selectedSection) {
      case 'organization':
        return <OrganizationSettingsSection organization={data.organization} />;
      case 'integrations':
        return <IntegrationSettingsSection integrations={data.integrations} />;
      case 'health':
        return <HealthSettingsSection health={data.health} />;
      case 'risks':
        return <RiskSettingsSection risks={data.risks} />;
      case 'account':
        return <AccountSettingsSection account={data.account} />;
      case 'preferences':
        return <PreferencesSection preferences={data.preferences} organizationId={organizationId} />;
      default:
        return <OrganizationSettingsSection organization={data.organization} />;
    }
  };

  return (
    <PageContainer>
      <div className="space-y-6">
        {/* Page Header Banner */}
        <div className="phm-card p-6 border-brand-100/60 dark:border-brand-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
              <Settings className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">
                System & Workspace Settings
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Centralized framework managing organization profiles, calculation engines, integrations, & security
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar + Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <SettingsSidebarNav />
          <div className="flex-1 w-full phm-card p-6">
            {renderSectionContent()}
          </div>
        </div>

        {/* Floating Unsaved Changes Notification Bar */}
        <UnsavedChangesBar />
      </div>
    </PageContainer>
  );
}
