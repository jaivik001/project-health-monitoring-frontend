import { UserCog } from 'lucide-react';
import { AccountSettingsPage } from '../account/pages/AccountSettingsPage';

/**
 * AccountSettingsSection
 * Delegates to the fully-featured AccountSettingsPage from `src/features/settings/account/`.
 * This wrapper preserves backward-compatible rendering via SettingsPage switch-case.
 */
export interface AccountSettingsSectionProps {
  // Kept for backward compat – AccountSettingsPage loads its own data via TanStack Query
  account?: {
    id: string | number;
    name: string;
    email: string;
    role: string;
    avatarUrl?: string;
    activeSessionsCount: number;
  };
}

export function AccountSettingsSection(_props: AccountSettingsSectionProps) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="border-b border-gray-100 dark:border-gray-800 pb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <UserCog className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          Account &amp; Profile Settings
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Manage your personal profile, credentials, authentication preferences &amp; active sessions
        </p>
      </div>

      {/* Full-featured Account Settings Page */}
      <AccountSettingsPage />
    </div>
  );
}
