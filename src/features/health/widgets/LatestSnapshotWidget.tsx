import { Cpu, Clock, CheckCircle2, Zap } from 'lucide-react';
import { HealthWidgetWrapper } from '../components/HealthWidgetWrapper';
import { SnapshotMetadata } from '../types/health.types';
import { Badge } from '@/shared/components/ui/Badge';

export interface LatestSnapshotWidgetProps {
  metadata?: SnapshotMetadata;
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
}

export function LatestSnapshotWidget({
  metadata,
  isLoading,
  isError,
  onRefresh,
}: LatestSnapshotWidgetProps) {
  const formatTime = (timeStr?: string) => {
    if (!timeStr) return 'N/A';
    try {
      const date = new Date(timeStr);
      return date.toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
    } catch {
      return timeStr;
    }
  };

  return (
    <HealthWidgetWrapper
      title="Latest Snapshot Execution Metadata"
      subtitle="NestJS health engine execution time, rules count, & snapshot status"
      icon={<Cpu className="h-5 w-5 text-indigo-500" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={!metadata}
      onRefresh={onRefresh}
      updatedAt={metadata?.generatedAt}
    >
      {metadata && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Generated Time */}
          <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
              <Clock className="h-3.5 w-3.5 text-indigo-500" /> Generated At
            </div>
            <p className="text-xs font-bold text-gray-900 dark:text-gray-100 pt-1">
              {formatTime(metadata.generatedAt)}
            </p>
          </div>

          {/* Duration */}
          <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
              <Zap className="h-3.5 w-3.5 text-amber-500" /> Calc Duration
            </div>
            <p className="text-sm font-bold text-gray-900 dark:text-gray-100 pt-1">
              {(metadata.durationMs / 1000).toFixed(2)}s <span className="text-[10px] text-gray-400 font-normal">({metadata.durationMs} ms)</span>
            </p>
          </div>

          {/* Engine Version */}
          <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
              <Cpu className="h-3.5 w-3.5 text-emerald-500" /> Engine Version
            </div>
            <p className="text-xs font-mono font-bold text-gray-900 dark:text-gray-100 pt-1">
              {metadata.engineVersion || 'v2.4.1'}
            </p>
          </div>

          {/* Status */}
          <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" /> Evaluation Status
            </div>
            <div className="pt-1">
              <Badge variant={metadata.status === 'SUCCESS' ? 'success' : 'warning'} size="sm">
                {metadata.status}
              </Badge>
            </div>
          </div>
        </div>
      )}
    </HealthWidgetWrapper>
  );
}
