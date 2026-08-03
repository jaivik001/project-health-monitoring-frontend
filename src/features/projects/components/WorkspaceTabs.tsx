import { ProjectWorkspaceTab } from '@/features/projects/types';
import { WORKSPACE_TABS } from '@/features/projects/constants';

export interface WorkspaceTabsProps {
  activeTab: ProjectWorkspaceTab;
  onTabChange: (tab: ProjectWorkspaceTab) => void;
}

export function WorkspaceTabs({ activeTab, onTabChange }: WorkspaceTabsProps) {
  return (
    <div className="border-b border-gray-200 dark:border-gray-800">
      <nav className="-mb-px flex space-x-2 overflow-x-auto pb-1 scrollbar-none" aria-label="Workspace tabs">
        {WORKSPACE_TABS.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`whitespace-nowrap rounded-t-xl px-4 py-2.5 text-xs font-semibold border-b-2 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                isActive
                  ? 'border-brand-600 bg-white text-brand-600 dark:border-brand-400 dark:bg-gray-900 dark:text-brand-400 shadow-2xs'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:border-gray-700 dark:hover:text-gray-200'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span>{tab.label}</span>
                {tab.isPlaceholder && (
                  <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[9px] font-mono text-gray-400 dark:bg-gray-800 dark:text-gray-500">
                    Draft
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
