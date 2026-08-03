import { HeartPulse, AlertTriangle, Users, Building, Zap, Clock } from 'lucide-react';
import { ProjectSummaryCardsData } from '../../types/overview.types';
import { getHealthScoreColor } from '../../utils';

export interface ProjectSummaryCardsProps {
  data: ProjectSummaryCardsData;
  isLoading?: boolean;
}

export function ProjectSummaryCards({ data, isLoading }: ProjectSummaryCardsProps) {
  const healthMeta = getHealthScoreColor(data.healthScore);

  const formatLastSync = (timeStr: string) => {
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

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 animate-pulse">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="phm-card p-4 space-y-2">
            <div className="h-3 w-1/2 bg-gray-200 dark:bg-gray-800 rounded" />
            <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-800 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {/* 1. Health Score */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1.5 border-emerald-100 dark:border-emerald-950">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">Health Score</span>
          <HeartPulse className="h-4 w-4 text-emerald-500" />
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className={`text-2xl font-extrabold ${healthMeta.text}`}>{data.healthScore}%</span>
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-75">{data.healthGrade}</span>
        </div>
        <span className="text-[10px] text-gray-400">Evaluated scorecard</span>
      </div>

      {/* 2. Risk Level */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1.5 border-amber-100 dark:border-amber-950">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">Risk Level</span>
          <AlertTriangle className="h-4 w-4 text-amber-500" />
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">{data.riskLevel}</span>
          <span className="text-[11px] font-semibold text-gray-500">({data.totalOpenRisks})</span>
        </div>
        <span className="text-[10px] text-gray-400">Open risk events</span>
      </div>

      {/* 3. Total Members */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">Members</span>
          <Users className="h-4 w-4 text-blue-500" />
        </div>
        <div className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">{data.totalMembers}</div>
        <span className="text-[10px] text-gray-400">Engineering team</span>
      </div>

      {/* 4. Total Clients */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">Clients</span>
          <Building className="h-4 w-4 text-purple-500" />
        </div>
        <div className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">{data.totalClients}</div>
        <span className="text-[10px] text-gray-400">Stakeholder contacts</span>
      </div>

      {/* 5. Connected Integrations */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">Integrations</span>
          <Zap className="h-4 w-4 text-brand-500" />
        </div>
        <div className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">{data.connectedIntegrationsCount}</div>
        <span className="text-[10px] text-gray-400">GitHub & ClickUp</span>
      </div>

      {/* 6. Last Sync */}
      <div className="phm-card p-4 flex flex-col justify-between space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">Last Sync</span>
          <Clock className="h-4 w-4 text-gray-400" />
        </div>
        <div className="text-lg font-bold text-gray-900 dark:text-gray-100 truncate">
          {formatLastSync(data.lastSyncAt)}
        </div>
        <span className="text-[10px] text-gray-400">Auto background sync</span>
      </div>
    </div>
  );
}
