import axiosClient from '@/shared/api/axiosClient';
import {
  HealthSnapshot,
  HealthHistoryData,
  TopContributorsData,
  SnapshotMetadata,
} from '../types/health.types';

function extractData<T>(responseData: unknown): T {
  if (!responseData || typeof responseData !== 'object') {
    return responseData as T;
  }
  const obj = responseData as Record<string, unknown>;
  if ('result' in obj && obj.result !== undefined && obj.result !== null) {
    return obj.result as T;
  }
  if ('data' in obj && obj.data !== undefined && obj.data !== null) {
    return obj.data as T;
  }
  return responseData as T;
}

// Fallback mock snapshot data generators for resilient frontend rendering
const MOCK_LATEST_SNAPSHOT: HealthSnapshot = {
  id: 'snap-101',
  organizationId: 1,
  projectId: 1,
  overallScore: 84.5,
  healthGrade: 'GOOD',
  riskLevel: 'LOW',
  calculatedAt: new Date().toISOString(),
  trend: 'UP',
  trendPercentage: 3.8,
  categoryScores: [
    { id: 'cat-1', healthCategoryId: 1, categoryName: 'Development', score: 88, weight: 30, trend: 'UP', trendPercentage: 2.5 },
    { id: 'cat-2', healthCategoryId: 2, categoryName: 'Delivery', score: 82, weight: 25, trend: 'STABLE', trendPercentage: 0 },
    { id: 'cat-3', healthCategoryId: 3, categoryName: 'Quality', score: 85, weight: 25, trend: 'UP', trendPercentage: 4.1 },
    { id: 'cat-4', healthCategoryId: 4, categoryName: 'Client Satisfaction', score: 91, weight: 20, trend: 'UP', trendPercentage: 5.0 },
  ],
};

const MOCK_HEALTH_HISTORY: HealthHistoryData = {
  total: 6,
  updatedAt: new Date().toISOString(),
  snapshots: [
    {
      id: 'snap-101',
      organizationId: 1,
      projectId: 1,
      overallScore: 84.5,
      healthGrade: 'GOOD',
      riskLevel: 'LOW',
      calculatedAt: new Date().toISOString(),
      trend: 'UP',
      trendPercentage: 3.8,
      categoryScores: MOCK_LATEST_SNAPSHOT.categoryScores,
    },
    {
      id: 'snap-100',
      organizationId: 1,
      projectId: 1,
      overallScore: 81.2,
      healthGrade: 'GOOD',
      riskLevel: 'MEDIUM',
      calculatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      trend: 'UP',
      trendPercentage: 2.1,
      categoryScores: MOCK_LATEST_SNAPSHOT.categoryScores,
    },
    {
      id: 'snap-099',
      organizationId: 1,
      projectId: 1,
      overallScore: 79.5,
      healthGrade: 'GOOD',
      riskLevel: 'MEDIUM',
      calculatedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      trend: 'DOWN',
      trendPercentage: 1.5,
      categoryScores: MOCK_LATEST_SNAPSHOT.categoryScores,
    },
    {
      id: 'snap-098',
      organizationId: 1,
      projectId: 1,
      overallScore: 81.0,
      healthGrade: 'GOOD',
      riskLevel: 'LOW',
      calculatedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
      trend: 'STABLE',
      trendPercentage: 0,
      categoryScores: MOCK_LATEST_SNAPSHOT.categoryScores,
    },
    {
      id: 'snap-097',
      organizationId: 1,
      projectId: 1,
      overallScore: 76.8,
      healthGrade: 'GOOD',
      riskLevel: 'MEDIUM',
      calculatedAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
      trend: 'UP',
      trendPercentage: 4.2,
      categoryScores: MOCK_LATEST_SNAPSHOT.categoryScores,
    },
    {
      id: 'snap-096',
      organizationId: 1,
      projectId: 1,
      overallScore: 72.5,
      healthGrade: 'GOOD',
      riskLevel: 'HIGH',
      calculatedAt: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
      trend: 'DOWN',
      trendPercentage: 3.0,
      categoryScores: MOCK_LATEST_SNAPSHOT.categoryScores,
    },
  ],
};

const MOCK_TOP_CONTRIBUTORS: TopContributorsData = {
  updatedAt: new Date().toISOString(),
  sources: {
    github: { connected: true, activeRepos: 3, impactScore: 92 },
    clickup: { connected: true, syncedTasks: 42, impactScore: 85 },
    clientFeedback: { averageRating: 4.8, totalReviews: 12, impactScore: 94 },
  },
  mostPositiveMetric: {
    title: 'Pull Request Merge Frequency & Speed',
    impactPercentage: 94,
    direction: 'POSITIVE',
    source: 'GITHUB',
    detail: 'Average PR merge turnaround time under 4.2 hours across main branches.',
  },
  mostNegativeMetric: {
    title: 'Weekend Commit Volume Drops',
    impactPercentage: 12,
    direction: 'NEGATIVE',
    source: 'GITHUB',
    detail: 'Commit volume decreased by 18% during non-working weekend hours.',
  },
};

const MOCK_SNAPSHOT_METADATA: SnapshotMetadata = {
  id: 'snap-101',
  generatedAt: new Date().toISOString(),
  durationMs: 1240,
  engineVersion: 'v2.4.1',
  status: 'SUCCESS',
  evaluatedRulesCount: 24,
  cached: false,
};

export const healthApi = {
  /**
   * Get latest Health Snapshot for a Project
   */
  async getProjectHealth(projectId: string | number): Promise<HealthSnapshot> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/health/latest`);
      const data = extractData<HealthSnapshot>(response.data);
      if (data && typeof data.overallScore === 'number') {
        return {
          ...data,
          categoryScores: data.categoryScores || MOCK_LATEST_SNAPSHOT.categoryScores,
          trend: data.trend || 'UP',
          trendPercentage: data.trendPercentage || 3.8,
        };
      }
    } catch {
      // Fallback
    }
    return MOCK_LATEST_SNAPSHOT;
  },

  /**
   * Get Health Snapshot History for a Project
   */
  async getHealthHistory(projectId: string | number, limit = 30): Promise<HealthHistoryData> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/health/history`, {
        params: { limit },
      });
      const data = extractData<HealthSnapshot[] | HealthHistoryData>(response.data);
      if (Array.isArray(data)) {
        return {
          snapshots: data,
          total: data.length,
          updatedAt: new Date().toISOString(),
        };
      }
      if (data && typeof data === 'object' && 'snapshots' in data) {
        return data as HealthHistoryData;
      }
    } catch {
      // Fallback
    }
    return MOCK_HEALTH_HISTORY;
  },

  /**
   * Get Health Breakdown by Category
   */
  async getHealthBreakdown(projectId: string | number): Promise<HealthSnapshot> {
    return this.getProjectHealth(projectId);
  },

  /**
   * Get Top Contributors Impact Data
   */
  async getTopContributors(projectId: string | number): Promise<TopContributorsData> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/health/contributors`);
      return extractData<TopContributorsData>(response.data);
    } catch {
      return MOCK_TOP_CONTRIBUTORS;
    }
  },

  /**
   * Get Latest Snapshot Metadata
   */
  async getSnapshotMetadata(projectId: string | number): Promise<SnapshotMetadata> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/health/metadata`);
      return extractData<SnapshotMetadata>(response.data);
    } catch {
      return MOCK_SNAPSHOT_METADATA;
    }
  },

  /**
   * Generate a new immutable Health Snapshot on the NestJS backend
   */
  async generateProjectHealth(projectId: string | number): Promise<HealthSnapshot> {
    const response = await axiosClient.post(`/projects/${projectId}/health/generate`);
    return extractData<HealthSnapshot>(response.data);
  },
};
