import { Activity, ShieldAlert, CheckCircle2, AlertOctagon, HelpCircle } from 'lucide-react';
import { RiskWidgetWrapper } from '../components/RiskWidgetWrapper';
import { RiskEventItem } from '../types/risk.types';
import { Badge } from '@/shared/components/ui/Badge';

export interface RiskTimelineWidgetProps {
  events?: RiskEventItem[];
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
  updatedAt?: string;
}

export function RiskTimelineWidget({
  events = [],
  isLoading,
  isError,
  onRefresh,
  updatedAt,
}: RiskTimelineWidgetProps) {
  const formatTimeAgo = (timeStr: string) => {
    try {
      const diffMs = Date.now() - new Date(timeStr).getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 60) return `${diffMins}m ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      return `${Math.floor(diffHours / 24)}d ago`;
    } catch {
      return timeStr;
    }
  };

  const renderStatusIcon = (status: string) => {
    switch (status) {
      case 'OPEN':
        return <AlertOctagon className="h-4 w-4 text-red-500" />;
      case 'ACKNOWLEDGED':
        return <ShieldAlert className="h-4 w-4 text-amber-500" />;
      case 'RESOLVED':
        return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
      default:
        return <HelpCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <RiskWidgetWrapper
      title="Risk Activity Audit Timeline"
      subtitle="Chronological log of triggered risk alerts, status updates, & resolutions"
      icon={<Activity className="h-5 w-5 text-amber-500" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={events.length === 0}
      onRefresh={onRefresh}
      updatedAt={updatedAt}
    >
      <div className="flex flex-col gap-3">
        {events.map((evt) => (
          <div
            key={evt.id}
            className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50/40 dark:bg-gray-900/30 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors"
          >
            <div className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shrink-0">
              {renderStatusIcon(evt.status)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-100 truncate">{evt.title}</h4>
                <span className="text-[11px] text-gray-400 shrink-0">{formatTimeAgo(evt.detectedAt)}</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{evt.description}</p>
              <div className="flex items-center gap-2 mt-1 text-[11px]">
                <Badge variant={evt.severity === 'CRITICAL' || evt.severity === 'HIGH' ? 'danger' : 'warning'} size="sm">
                  {evt.severity}
                </Badge>
                <span className="text-gray-400">Source: {evt.source || 'SYSTEM'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </RiskWidgetWrapper>
  );
}
