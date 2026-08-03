import { useState } from 'react';
import { SlidersHorizontal, Sun, Moon, Laptop, Languages, Clock, Calendar, Save } from 'lucide-react';
import { UserPreferences } from '../types/settings.types';
import { TIMEZONE_OPTIONS, DATE_FORMAT_OPTIONS, LANGUAGE_OPTIONS } from '../constants/settings.constants';
import { useUpdatePreferencesMutation } from '../hooks/useUpdatePreferencesMutation';
import { useTheme } from '@/shared/hooks/useTheme';
import { Button } from '@/shared/components/ui/Button';

export interface PreferencesSectionProps {
  preferences: UserPreferences;
  organizationId: string | number;
}

export function PreferencesSection({ preferences, organizationId }: PreferencesSectionProps) {
  const { theme, setTheme } = useTheme();
  const updatePreferencesMutation = useUpdatePreferencesMutation(organizationId);

  const [language, setLanguage] = useState(preferences.language || 'en-US');
  const [timezone, setTimezone] = useState(preferences.timezone || 'UTC');
  const [dateFormat, setDateFormat] = useState(preferences.dateFormat || 'YYYY-MM-DD');

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    updatePreferencesMutation.mutate({ theme: newTheme });
  };

  const handleSave = () => {
    updatePreferencesMutation.mutate({
      theme,
      language,
      timezone,
      dateFormat,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-purple-500" />
            User Preferences
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Personalize your workspace appearance, language, & locale formatting presets
          </p>
        </div>
        <Button
          onClick={handleSave}
          disabled={updatePreferencesMutation.isPending}
          className="gap-2 font-semibold shadow-sm"
        >
          <Save className="h-4 w-4" />
          {updatePreferencesMutation.isPending ? 'Saving...' : 'Save Preferences'}
        </Button>
      </div>

      {/* Theme Preference Selection */}
      <div className="phm-card p-5 space-y-3">
        <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100">Interface Theme</h3>
        <p className="text-[11px] text-gray-500">Select your preferred visual mode for Project Health Monitor</p>

        <div className="grid grid-cols-3 gap-3 pt-2">
          {/* Light Theme */}
          <button
            type="button"
            onClick={() => handleThemeChange('light')}
            className={`p-4 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold transition-all ${
              theme === 'light'
                ? 'border-brand-500 bg-brand-50/50 text-brand-700 dark:bg-brand-950/40 shadow-sm ring-2 ring-brand-500/20'
                : 'border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            <Sun className="h-5 w-5 text-amber-500" /> Light Mode
          </button>

          {/* Dark Theme */}
          <button
            type="button"
            onClick={() => handleThemeChange('dark')}
            className={`p-4 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold transition-all ${
              theme === 'dark'
                ? 'border-brand-500 bg-brand-50/50 text-brand-700 dark:bg-brand-950/40 shadow-sm ring-2 ring-brand-500/20'
                : 'border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            <Moon className="h-5 w-5 text-purple-400" /> Dark Mode
          </button>

          {/* System Theme */}
          <button
            type="button"
            onClick={() => handleThemeChange('system')}
            className={`p-4 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold transition-all ${
              theme === 'system'
                ? 'border-brand-500 bg-brand-50/50 text-brand-700 dark:bg-brand-950/40 shadow-sm ring-2 ring-brand-500/20'
                : 'border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            <Laptop className="h-5 w-5 text-blue-500" /> System Theme
          </button>
        </div>
      </div>

      {/* Language & Regional Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Language */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <Languages className="h-3.5 w-3.5 text-gray-400" /> Display Language
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-900 focus:border-brand-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Timezone */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-gray-400" /> Preferred Timezone
          </label>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-900 focus:border-brand-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            {TIMEZONE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Date Format */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-gray-400" /> Preferred Date Format
          </label>
          <select
            value={dateFormat}
            onChange={(e) => setDateFormat(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-900 focus:border-brand-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            {DATE_FORMAT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
