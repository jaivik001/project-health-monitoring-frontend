import { RefreshCw, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { DashboardRole, WidgetConfig } from '../types/dashboard.types';
import { ROLE_DISPLAY_NAMES } from '../constants/dashboard.constants';
import { DashboardGrid } from './DashboardGrid';
import { Button } from '@/shared/components/ui/Button';
import { Badge } from '@/shared/components/ui/Badge';

export interface DashboardShellProps {
  activeRole: DashboardRole;
  layout: WidgetConfig[];
  isRefreshingAll?: boolean;
  onRefreshAll: () => void;
}

export function DashboardShell({
  activeRole,
  layout,
  isRefreshingAll = false,
  onRefreshAll,
}: DashboardShellProps) {
  return (
    <div className="space-y-6">
      {/* Executive Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
              <LayoutDashboard className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="phm-heading-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-3xl">
                  Project Health Dashboard
                </h1>
                <Badge variant="brand" className="gap-1 text-xs font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {ROLE_DISPLAY_NAMES[activeRole].label}
                </Badge>
              </div>
              <p className="phm-subtitle text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {ROLE_DISPLAY_NAMES[activeRole].description}
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          {/* Refresh All Widgets Button */}
          <Button
            variant="primary"
            size="sm"
            onClick={onRefreshAll}
            disabled={isRefreshingAll}
            className="gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshingAll ? 'animate-spin' : ''}`} />
            <span>Refresh All</span>
          </Button>
        </div>
      </div>

      {/* Dashboard Grid System */}
      <DashboardGrid layout={layout} />
    </div>
  );
}
