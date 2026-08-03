import { RiskSeverity, RiskStatus } from '../types/risk.types';

export const RISK_QUERY_KEYS = {
  ALL: (projectId: string | number) => ['projects', projectId, 'risks'] as const,
  LATEST: (projectId: string | number) => ['projects', projectId, 'risks', 'latest'] as const,
  HISTORY: (projectId: string | number) => ['projects', projectId, 'risks', 'history'] as const,
  EVENTS: (projectId: string | number, status?: string) => ['projects', projectId, 'risks', 'events', status || 'all'] as const,
  CONTRIBUTORS: (projectId: string | number) => ['projects', projectId, 'risks', 'contributors'] as const,
};

export const SEVERITY_OPTIONS: { label: string; value: RiskSeverity | 'ALL' }[] = [
  { label: 'All Severities', value: 'ALL' },
  { label: 'Critical', value: 'CRITICAL' },
  { label: 'High', value: 'HIGH' },
  { label: 'Medium', value: 'MEDIUM' },
  { label: 'Low', value: 'LOW' },
];

export const STATUS_OPTIONS: { label: string; value: RiskStatus | 'ALL' }[] = [
  { label: 'All Statuses', value: 'ALL' },
  { label: 'Open', value: 'OPEN' },
  { label: 'Acknowledged', value: 'ACKNOWLEDGED' },
  { label: 'Resolved', value: 'RESOLVED' },
  { label: 'Ignored', value: 'IGNORED' },
];
