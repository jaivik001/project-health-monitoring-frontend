export type RiskSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type RiskStatus = 'OPEN' | 'ACKNOWLEDGED' | 'RESOLVED' | 'IGNORED';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface RiskEventItem {
  id: string | number;
  projectRiskSnapshotId?: string | number;
  riskDefinitionId?: string | number;
  metricDefinitionId?: string | number;
  severity: RiskSeverity;
  title: string;
  description?: string;
  currentValue: number;
  thresholdValue: number;
  status: RiskStatus;
  detectedAt: string;
  resolvedAt?: string;
  source?: 'GITHUB' | 'CLICKUP' | 'SYSTEM' | 'HEALTH_ENGINE';
}

export interface RiskSnapshot {
  id: string | number;
  organizationId: string | number;
  projectId: string | number;
  projectHealthSnapshotId?: string | number;
  overallRiskScore: number;
  riskLevel: RiskLevel;
  totalOpenRisks: number;
  criticalRiskCount: number;
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  resolvedRiskCount?: number;
  calculatedAt: string;
  riskEvents?: RiskEventItem[];
}

export interface RiskHistoryData {
  snapshots: RiskSnapshot[];
  total: number;
  updatedAt: string;
}

export interface RiskFilterParams {
  searchKeyword?: string;
  severity?: RiskSeverity | 'ALL';
  status?: RiskStatus | 'ALL';
  sortBy?: 'severity' | 'detectedAt' | 'title';
  sortOrder?: 'ASC' | 'DESC';
  page?: number;
  limit?: number;
}

export interface TopRiskContributorsData {
  sources: {
    github: { connected: boolean; activeRisksCount: number; impactScore: number };
    clickup: { connected: boolean; overdueTaskRisksCount: number; impactScore: number };
    clientFeedback: { lowRatingRisksCount: number; impactScore: number };
  };
  mostFrequentRisk: {
    title: string;
    occurrencesCount: number;
    severity: RiskSeverity;
    detail: string;
  };
  highestSeverityRisk: {
    title: string;
    severity: RiskSeverity;
    currentValue: number;
    thresholdValue: number;
    detail: string;
  };
  updatedAt: string;
}
