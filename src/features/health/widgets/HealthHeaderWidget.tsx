import { HeartPulse, TrendingUp, TrendingDown, Minus, Play, Clock, Sparkles } from 'lucide-react';
import { HealthSnapshot } from '../types/health.types';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';

export interface HealthHeaderWidgetProps {
  snapshot?: HealthSnapshot;
  isGenerating?: boolean;
  onGenerateSnapshot?: () => void;
}

export function HealthHeaderWidget({
  snapshot,
  isGenerating,
  onGenerateSnapshot,
}: HealthHeaderWidgetProps) {
  const score = snapshot?.overallScore ?? 84.5;
  const grade = snapshot?.healthGrade || 'GOOD';
  const trend = snapshot?.trend || 'UP';
  const trendPercentage = snapshot?.trendPercentage ?? 3.8;
  const calculatedAt = snapshot?.calculatedAt;

  const renderTrendBadge = () => {
    if (trend === 'UP') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          <TrendingUp className="h-3.5 w-3.5" />
          +{trendPercentage}%
        </span>
      );
    }
    if (trend === 'DOWN') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 text-xs font-bold">
          <TrendingDown className="h-3.5 w-3.5" />
          -{trendPercentage}%
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-bold">
        <Minus className="h-3.5 w-3.5" />
        Stable
      </span>
    );
  };

  const renderGradeBadge = () => {
    switch (grade) {
      case 'EXCELLENT':
        return <Badge variant="success" size="md">EXCELLENT</Badge>;
      case 'GOOD':
        return <Badge variant="info" size="md">GOOD</Badge>;
      case 'WARNING':
        return <Badge variant="warning" size="md">WARNING</Badge>;
      case 'CRITICAL':
        return <Badge variant="danger" size="md">CRITICAL</Badge>;
      default:
        return <Badge variant="neutral" size="md">{grade}</Badge>;
    }
  };

  const formatCalculatedTime = (timeStr?: string) => {
    if (!timeStr) return 'Recently';
    try {
      const date = new Date(timeStr);
      return date.toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return timeStr;
    }
  };

  return (
    <div className="phm-card p-6 border-emerald-100/60 dark:border-emerald-900/40">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left Side: Score & Grade */}
        <div className="flex items-center gap-5">
          <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 shrink-0">
            <HeartPulse className="h-9 w-9" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">
                {score.toFixed(1)} <span className="text-base font-normal text-gray-500">/ 100</span>
              </h2>
              {renderGradeBadge()}
              {renderTrendBadge()}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gray-400" />
              Last calculated at: <span className="font-semibold text-gray-700 dark:text-gray-300">{formatCalculatedTime(calculatedAt)}</span>
            </p>
          </div>
        </div>

        {/* Right Side: Generate Snapshot Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="primary"
            onClick={onGenerateSnapshot}
            disabled={isGenerating}
            className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 font-semibold shadow-md shadow-emerald-500/20"
          >
            {isGenerating ? (
              <>
                <Sparkles className="h-4 w-4 animate-spin" />
                Calculating...
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                Generate Snapshot
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
