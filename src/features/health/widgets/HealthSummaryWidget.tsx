import { HeartPulse, ShieldAlert, TrendingUp, Award } from 'lucide-react';
import { HealthSnapshot } from '../types/health.types';
import { Badge } from '@/shared/components/ui/Badge';

export interface HealthSummaryWidgetProps {
  snapshot?: HealthSnapshot;
  isLoading?: boolean;
}

export function HealthSummaryWidget({ snapshot, isLoading }: HealthSummaryWidgetProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="phm-card p-5 space-y-3">
            <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-800 rounded" />
            <div className="h-8 w-3/4 bg-gray-200 dark:bg-gray-800 rounded" />
          </div>
        ))}
      </div>
    );
  }

  const score = snapshot?.overallScore ?? 84.5;
  const grade = snapshot?.healthGrade || 'GOOD';
  const riskLevel = snapshot?.riskLevel || 'LOW';
  const trendPercentage = snapshot?.trendPercentage ?? 3.8;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Overall Health Score */}
      <div className="phm-card p-5 space-y-2 border-emerald-100 dark:border-emerald-950">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Overall Health Score</span>
          <HeartPulse className="h-4 w-4 text-emerald-500" />
        </div>
        <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
          {score.toFixed(1)}%
        </div>
        <p className="text-[11px] text-gray-400">Weighted evaluation engine</p>
      </div>

      {/* 2. Health Grade */}
      <div className="phm-card p-5 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Health Grade</span>
          <Award className="h-4 w-4 text-blue-500" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">{grade}</span>
          <Badge variant={grade === 'EXCELLENT' ? 'success' : 'info'} size="sm">Active</Badge>
        </div>
        <p className="text-[11px] text-gray-400">Evaluated performance tier</p>
      </div>

      {/* 3. Health Trend */}
      <div className="phm-card p-5 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Health Trend</span>
          <TrendingUp className="h-4 w-4 text-emerald-500" />
        </div>
        <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
          +{trendPercentage}%
        </div>
        <p className="text-[11px] text-gray-400">Compared to previous period</p>
      </div>

      {/* 4. Health Status (Risk Level) */}
      <div className="phm-card p-5 space-y-2 border-amber-100 dark:border-amber-950">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Risk Status</span>
          <ShieldAlert className="h-4 w-4 text-amber-500" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">{riskLevel}</span>
          <Badge variant="warning" size="sm">Monitored</Badge>
        </div>
        <p className="text-[11px] text-gray-400">Risk event exposure level</p>
      </div>
    </div>
  );
}
