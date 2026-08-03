import { AlertCircle } from 'lucide-react';
import { useSettingsUiStore } from '../stores/settingsUiStore';

export function UnsavedChangesBar() {
  const hasUnsavedChanges = useSettingsUiStore((s) => s.hasUnsavedChanges);

  if (!hasUnsavedChanges) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-lg px-4 animate-in slide-in-from-bottom duration-300">
      <div className="phm-card p-4 bg-amber-500 text-white dark:bg-amber-600 shadow-2xl flex items-center justify-between gap-3 rounded-2xl border border-amber-400">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <AlertCircle className="h-5 w-5 text-white shrink-0" />
          <span>You have unsaved changes in this settings section.</span>
        </div>
      </div>
    </div>
  );
}
