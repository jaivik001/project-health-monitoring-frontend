import { ShieldAlert, AlertTriangle, CheckCircle2, Flame, Layers } from 'lucide-react';
import { RiskSnapshot } from '../types/risk.types';
import { Badge } from '@/shared/components/ui/Badge';

export interface RiskSummaryWidgetProps {
  snapshot?: RiskSnapshot;
  isLoading?: boolean;
}

export function RiskSummaryWidget({ snapshot, isLoading }: RiskSummaryWidgetProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 animate-pulse">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="phm-card p-4 space-y-2">
            <div className="h-3 w-1/2 bg-gray-200 dark:bg-gray-800 rounded" />
            <div className="h-7 w-3/4 bg-gray-200 dark:bg-gray-800 rounded" />
          </div>
        ))}
      </div>
    );
  }

  const score = snapshot?.overallRiskScore ?? 28.5;
  const level = snapshot?.riskLevel || 'LOW';
  const openRisks = snapshot?.totalOpenRisks ?? 2;
  const resolvedRisks = snapshot?.resolvedRiskCount ?? 1;
  const criticalRisks = snapshot?.criticalRiskCount ?? 1;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
      {/* 1. Overall Risk Score */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1 border-amber-100 dark:border-amber-950">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Overall Risk Score</span>
          <ShieldAlert className="h-4 w-4 text-amber-500" />
        </div>
        <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">
          {score.toFixed(1)}
        </div>
        <span className="text-[10px] text-gray-400">Weighted risk index</span>
      </div>

      {/* 2. Risk Level */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Risk Level</span>
          <Layers className="h-4 w-4 text-blue-500" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xl font-extrabold text-gray-900 dark:text-gray-100">{level}</span>
          <Badge variant={level === 'LOW' ? 'success' : 'warning'} size="sm">Active</Badge>
        </div>
        <span className="text-[10px] text-gray-400">Evaluated exposure level</span>
      </div>

      {/* 3. Total Open Risks */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Open Risks</span>
          <AlertTriangle className="h-4 w-4 text-amber-500" />
        </div>
        <div className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">{openRisks}</div>
        <span className="text-[10px] text-gray-400">Requires monitoring</span>
      </div>

      {/* 4. Resolved Risks */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Resolved Risks</span>
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
        </div>
        <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{resolvedRisks}</div>
        <span className="text-[10px] text-gray-400">Successfully mitigated</span>
      </div>

      {/* 5. Critical Risks */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1 border-red-100 dark:border-red-950">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
          <span>Critical Risks</span>
          <Flame className="h-4 w-4 text-red-500" />
        </div>
        <div className="text-2xl font-extrabold text-red-600 dark:text-red-400">{criticalRisks}</div>
        <span className="text-[10px] text-gray-400">Immediate action needed</span>
      </div>
    </div>
  );
}
