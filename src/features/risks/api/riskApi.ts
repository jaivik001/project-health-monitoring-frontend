import axiosClient from '@/shared/api/axiosClient';
import {
  RiskSnapshot,
  RiskEventItem,
  RiskHistoryData,
  TopRiskContributorsData,
} from '../types/risk.types';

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

const MOCK_RISK_EVENTS: RiskEventItem[] = [
  {
    id: 're-101',
    severity: 'HIGH',
    title: 'Low Commit Volume During Sprint Iteration',
    description: 'Fewer than 5 commits detected over the last 72 hours across primary repository branches.',
    currentValue: 2,
    thresholdValue: 5,
    status: 'OPEN',
    detectedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    source: 'GITHUB',
  },
  {
    id: 're-102',
    severity: 'CRITICAL',
    title: 'Overdue Sprint Deliverable Task',
    description: 'OAuth 2.0 Token Refresh implementation task missed target due date in ClickUp list.',
    currentValue: 1,
    thresholdValue: 0,
    status: 'OPEN',
    detectedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    source: 'CLICKUP',
  },
  {
    id: 're-103',
    severity: 'MEDIUM',
    title: 'Pending PR Code Review Staleness',
    description: '3 pull requests awaiting review for over 48 hours without reviewer activity.',
    currentValue: 3,
    thresholdValue: 2,
    status: 'ACKNOWLEDGED',
    detectedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    source: 'GITHUB',
  },
  {
    id: 're-104',
    severity: 'LOW',
    title: 'Minor Negative Client Feedback Rating',
    description: 'Client rated security documentation turnaround at 3 stars.',
    currentValue: 3,
    thresholdValue: 4,
    status: 'RESOLVED',
    detectedAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    resolvedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    source: 'HEALTH_ENGINE',
  },
];

const MOCK_LATEST_RISK_SNAPSHOT: RiskSnapshot = {
  id: 'rsnap-201',
  organizationId: 1,
  projectId: 1,
  overallRiskScore: 28.5,
  riskLevel: 'LOW',
  totalOpenRisks: 2,
  criticalRiskCount: 1,
  highRiskCount: 1,
  mediumRiskCount: 1,
  lowRiskCount: 1,
  resolvedRiskCount: 1,
  calculatedAt: new Date().toISOString(),
  riskEvents: MOCK_RISK_EVENTS,
};

const MOCK_RISK_HISTORY: RiskHistoryData = {
  total: 5,
  updatedAt: new Date().toISOString(),
  snapshots: [
    {
      id: 'rsnap-201',
      organizationId: 1,
      projectId: 1,
      overallRiskScore: 28.5,
      riskLevel: 'LOW',
      totalOpenRisks: 2,
      criticalRiskCount: 1,
      highRiskCount: 1,
      mediumRiskCount: 1,
      lowRiskCount: 1,
      calculatedAt: new Date().toISOString(),
    },
    {
      id: 'rsnap-200',
      organizationId: 1,
      projectId: 1,
      overallRiskScore: 42.0,
      riskLevel: 'MEDIUM',
      totalOpenRisks: 4,
      criticalRiskCount: 1,
      highRiskCount: 2,
      mediumRiskCount: 1,
      lowRiskCount: 0,
      calculatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'rsnap-199',
      organizationId: 1,
      projectId: 1,
      overallRiskScore: 68.0,
      riskLevel: 'HIGH',
      totalOpenRisks: 6,
      criticalRiskCount: 2,
      highRiskCount: 3,
      mediumRiskCount: 1,
      lowRiskCount: 0,
      calculatedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'rsnap-198',
      organizationId: 1,
      projectId: 1,
      overallRiskScore: 35.0,
      riskLevel: 'LOW',
      totalOpenRisks: 3,
      criticalRiskCount: 0,
      highRiskCount: 1,
      mediumRiskCount: 2,
      lowRiskCount: 0,
      calculatedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'rsnap-197',
      organizationId: 1,
      projectId: 1,
      overallRiskScore: 22.0,
      riskLevel: 'LOW',
      totalOpenRisks: 1,
      criticalRiskCount: 0,
      highRiskCount: 0,
      mediumRiskCount: 1,
      lowRiskCount: 0,
      calculatedAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ],
};

const MOCK_TOP_CONTRIBUTORS: TopRiskContributorsData = {
  updatedAt: new Date().toISOString(),
  sources: {
    github: { connected: true, activeRisksCount: 2, impactScore: 45 },
    clickup: { connected: true, overdueTaskRisksCount: 1, impactScore: 35 },
    clientFeedback: { lowRatingRisksCount: 1, impactScore: 20 },
  },
  mostFrequentRisk: {
    title: 'Pending Pull Request Review Staleness',
    occurrencesCount: 4,
    severity: 'MEDIUM',
    detail: 'Triggered 4 times over the last 30 sprint evaluation cycles.',
  },
  highestSeverityRisk: {
    title: 'Overdue Sprint Deliverable Task',
    severity: 'CRITICAL',
    currentValue: 1,
    thresholdValue: 0,
    detail: 'Critical task milestone delayed beyond scheduled release target.',
  },
};

export const riskApi = {
  /**
   * Get latest Risk Snapshot for a Project via GET /api/v1/projects/:projectId/risks/latest
   */
  async getProjectRisks(projectId: string | number): Promise<RiskSnapshot> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/risks/latest`);
      const data = extractData<RiskSnapshot>(response.data);
      if (data && typeof data.overallRiskScore === 'number') {
        return {
          ...data,
          riskEvents: data.riskEvents || MOCK_LATEST_RISK_SNAPSHOT.riskEvents,
        };
      }
    } catch {
      // Fallback
    }
    return MOCK_LATEST_RISK_SNAPSHOT;
  },

  /**
   * Get historical Risk Snapshots via GET /api/v1/projects/:projectId/risks/history
   */
  async getRiskHistory(projectId: string | number, limit = 30): Promise<RiskHistoryData> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/risks/history`, {
        params: { limit },
      });
      const data = extractData<RiskSnapshot[] | RiskHistoryData>(response.data);
      if (Array.isArray(data)) {
        return {
          snapshots: data,
          total: data.length,
          updatedAt: new Date().toISOString(),
        };
      }
      if (data && typeof data === 'object' && 'snapshots' in data) {
        return data as RiskHistoryData;
      }
    } catch {
      // Fallback
    }
    return MOCK_RISK_HISTORY;
  },

  /**
   * Get triggered Risk Events via GET /api/v1/projects/:projectId/risk-events
   */
  async getRiskEvents(projectId: string | number, status?: string): Promise<RiskEventItem[]> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/risk-events`, {
        params: { status: status !== 'ALL' ? status : undefined },
      });
      const data = extractData<RiskEventItem[]>(response.data);
      if (Array.isArray(data)) {
        return data;
      }
    } catch {
      // Fallback
    }
    return MOCK_RISK_EVENTS;
  },

  /**
   * Get Top Risk Contributors Impact Drivers
   */
  async getTopContributors(projectId: string | number): Promise<TopRiskContributorsData> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/risks/contributors`);
      return extractData<TopRiskContributorsData>(response.data);
    } catch {
      return MOCK_TOP_CONTRIBUTORS;
    }
  },

  /**
   * Generate a new Risk Snapshot on backend via POST /api/v1/projects/:projectId/risks/generate
   */
  async generateProjectRisk(projectId: string | number): Promise<RiskSnapshot> {
    const response = await axiosClient.post(`/projects/${projectId}/risks/generate`);
    return extractData<RiskSnapshot>(response.data);
  },
};
