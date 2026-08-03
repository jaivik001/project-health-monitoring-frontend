export type HealthGrade = 'EXCELLENT' | 'GOOD' | 'WARNING' | 'CRITICAL';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface CategoryScoreItem {
  id: string | number;
  healthCategoryId: number;
  categoryName: string;
  score: number;
  weight: number;
  trend?: 'UP' | 'DOWN' | 'STABLE';
  trendPercentage?: number;
}

export interface HealthSnapshot {
  id: string | number;
  organizationId: string | number;
  projectId: string | number;
  metricSnapshotId?: string | number;
  overallScore: number;
  healthGrade: HealthGrade;
  riskLevel: RiskLevel;
  calculatedAt: string;
  categoryScores: CategoryScoreItem[];
  trend?: 'UP' | 'DOWN' | 'STABLE';
  trendPercentage?: number;
}

export interface HealthHistoryData {
  snapshots: HealthSnapshot[];
  total: number;
  updatedAt: string;
}

export interface HealthBreakdownData {
  latestSnapshot: HealthSnapshot;
  categories: CategoryScoreItem[];
  updatedAt: string;
}

export interface TopContributorMetric {
  title: string;
  impactPercentage: number;
  direction: 'POSITIVE' | 'NEGATIVE';
  source: 'GITHUB' | 'CLICKUP' | 'CLIENT_FEEDBACK';
  detail: string;
}

export interface TopContributorsData {
  sources: {
    github: { connected: boolean; activeRepos: number; impactScore: number };
    clickup: { connected: boolean; syncedTasks: number; impactScore: number };
    clientFeedback: { averageRating: number; totalReviews: number; impactScore: number };
  };
  mostPositiveMetric: TopContributorMetric;
  mostNegativeMetric: TopContributorMetric;
  updatedAt: string;
}

export interface SnapshotMetadata {
  id: string | number;
  generatedAt: string;
  durationMs: number;
  engineVersion: string;
  status: 'SUCCESS' | 'FAILED' | 'CACHED';
  evaluatedRulesCount: number;
  cached: boolean;
}
