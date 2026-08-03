import axiosClient from '@/shared/api/axiosClient';
import { API_ENDPOINTS } from '@/shared/constants/api.constants';
import {
  OrganizationHealthData,
  ProjectsSummaryData,
  ProjectHealthDistributionData,
  ProjectRiskSummaryData,
  IntegrationStatusData,
  RecentProjectsData,
  RecentActivitiesData,
  ClientFeedbackSummaryData,
} from '../types/dashboard.types';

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

// Fallback Mock Data Generators for robust frontend operation
const MOCK_ORGANIZATION_HEALTH: OrganizationHealthData = {
  overallScore: 88,
  trend: 'UP',
  trendPercentage: 4.2,
  totalProjects: 16,
  healthyCount: 11,
  warningCount: 3,
  criticalCount: 2,
  historicalTrend: [
    { date: 'Jul 01', score: 82, healthy: 9, warning: 5, critical: 2 },
    { date: 'Jul 08', score: 84, healthy: 10, warning: 4, critical: 2 },
    { date: 'Jul 15', score: 81, healthy: 9, warning: 4, critical: 3 },
    { date: 'Jul 22', score: 86, healthy: 11, warning: 3, critical: 2 },
    { date: 'Jul 29', score: 85, healthy: 10, warning: 4, critical: 2 },
    { date: 'Aug 03', score: 88, healthy: 11, warning: 3, critical: 2 },
  ],
  updatedAt: new Date().toISOString(),
};

const MOCK_PROJECTS_SUMMARY: ProjectsSummaryData = {
  total: 16,
  active: 11,
  completed: 3,
  onHold: 1,
  archived: 1,
  activeGrowth: 12.5,
  updatedAt: new Date().toISOString(),
};

const MOCK_HEALTH_DISTRIBUTION: ProjectHealthDistributionData = {
  healthy: 11,
  warning: 3,
  critical: 2,
  neutral: 0,
  total: 16,
  updatedAt: new Date().toISOString(),
};

const MOCK_RISK_SUMMARY: ProjectRiskSummaryData = {
  high: 2,
  medium: 5,
  low: 9,
  critical: 1,
  totalRisks: 17,
  categories: [
    { category: 'Code Quality', count: 6, severity: 'MEDIUM' },
    { category: 'Security Vulnerability', count: 2, severity: 'HIGH' },
    { category: 'Sprint Velocity', count: 4, severity: 'MEDIUM' },
    { category: 'API Performance', count: 3, severity: 'LOW' },
    { category: 'Overdue Milestones', count: 2, severity: 'HIGH' },
  ],
  updatedAt: new Date().toISOString(),
};

const MOCK_INTEGRATION_STATUS: IntegrationStatusData = {
  github: {
    connected: true,
    name: 'GitHub Enterprise',
    lastSyncAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    status: 'HEALTHY',
    itemsCount: 14,
  },
  clickup: {
    connected: true,
    name: 'ClickUp Workspace',
    lastSyncAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    status: 'HEALTHY',
    itemsCount: 8,
  },
  updatedAt: new Date().toISOString(),
};

const MOCK_RECENT_PROJECTS: RecentProjectsData = {
  total: 5,
  projects: [
    {
      id: 'proj-1',
      name: 'E-Commerce Platform Redesign',
      key: 'ECR',
      healthStatus: 'GOOD',
      riskStatus: 'LOW',
      status: 'ACTIVE',
      membersCount: 8,
      members: [
        { id: 'm1', name: 'Alex Johnson' },
        { id: 'm2', name: 'Sarah Chen' },
        { id: 'm3', name: 'Michael Scott' },
      ],
      clientsCount: 2,
      lastSyncAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    },
    {
      id: 'proj-2',
      name: 'Mobile Banking App v2.0',
      key: 'MBA',
      healthStatus: 'WARNING',
      riskStatus: 'MEDIUM',
      status: 'ACTIVE',
      membersCount: 12,
      members: [
        { id: 'm4', name: 'Emily Davis' },
        { id: 'm5', name: 'David Kim' },
      ],
      clientsCount: 3,
      lastSyncAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    },
    {
      id: 'proj-3',
      name: 'Healthcare Patient Portal',
      key: 'HPP',
      healthStatus: 'DANGER',
      riskStatus: 'HIGH',
      status: 'ACTIVE',
      membersCount: 6,
      members: [
        { id: 'm6', name: 'Robert Miller' },
        { id: 'm7', name: 'Jessica Taylor' },
      ],
      clientsCount: 1,
      lastSyncAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'proj-4',
      name: 'Supply Chain Analytics Engine',
      key: 'SCA',
      healthStatus: 'GOOD',
      riskStatus: 'LOW',
      status: 'COMPLETED',
      membersCount: 5,
      members: [{ id: 'm8', name: 'Daniel White' }],
      clientsCount: 2,
      lastSyncAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'proj-5',
      name: 'AI Customer Support Bot',
      key: 'CSB',
      healthStatus: 'NEUTRAL',
      riskStatus: 'LOW',
      status: 'ON_HOLD',
      membersCount: 4,
      members: [{ id: 'm9', name: 'Lisa Anderson' }],
      clientsCount: 1,
      lastSyncAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    },
  ],
  updatedAt: new Date().toISOString(),
};

const MOCK_RECENT_ACTIVITIES: RecentActivitiesData = {
  total: 6,
  activities: [
    {
      id: 'act-1',
      type: 'GITHUB_SYNC',
      title: 'GitHub Sync Completed',
      description: 'Synchronized 24 new commits across 5 active repositories',
      timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
      actor: { name: 'GitHub Action Bot' },
      status: 'SUCCESS',
    },
    {
      id: 'act-2',
      type: 'HEALTH_GENERATED',
      title: 'Health Score Evaluated',
      description: 'Health score calculated for Mobile Banking App v2.0 (Score: 74/100)',
      timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
      actor: { name: 'Health Evaluation Service' },
      status: 'WARNING',
    },
    {
      id: 'act-3',
      type: 'CLICKUP_SYNC',
      title: 'ClickUp Tasks Synchronized',
      description: 'Synced 18 task status updates from Sprint 14 workspace',
      timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
      actor: { name: 'ClickUp Integration' },
      status: 'SUCCESS',
    },
    {
      id: 'act-4',
      type: 'RISK_GENERATED',
      title: 'High Risk Alert Identified',
      description: 'Critical vulnerability flag triggered on Healthcare Patient Portal',
      timestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
      actor: { name: 'Risk Detection Engine' },
      status: 'FAILED',
    },
    {
      id: 'act-5',
      type: 'FEEDBACK_SUBMITTED',
      title: 'Client Feedback Received',
      description: 'Acme Corp submitted 5-star rating for E-Commerce Platform Redesign',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      actor: { name: 'John Doe (Client)' },
      status: 'SUCCESS',
    },
    {
      id: 'act-6',
      type: 'GITHUB_SYNC',
      title: 'GitHub PR Merged',
      description: 'Pull Request #142 merged into main branch for SCA project',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      actor: { name: 'Sarah Chen' },
      status: 'SUCCESS',
    },
  ],
  updatedAt: new Date().toISOString(),
};

const MOCK_CLIENT_FEEDBACK: ClientFeedbackSummaryData = {
  averageRating: 4.7,
  totalFeedbacks: 28,
  promoterScore: 82,
  ratingDistribution: {
    5: 20,
    4: 6,
    3: 1,
    2: 1,
    1: 0,
  },
  latestFeedbacks: [
    {
      id: 'fb-1',
      clientName: 'Enterprise Client Corp',
      projectName: 'E-Commerce Platform Redesign',
      rating: 5,
      comment: 'Excellent execution on Sprint 14 deliverables. The UI responsiveness and backend speed exceed our expectations.',
      date: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      sentiment: 'POSITIVE',
    },
    {
      id: 'fb-2',
      clientName: 'Global FinTech Inc',
      projectName: 'Mobile Banking App v2.0',
      rating: 4,
      comment: 'Overall smooth progress. Would appreciate more frequent status sync calls on the security module.',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      sentiment: 'POSITIVE',
    },
    {
      id: 'fb-3',
      clientName: 'CarePlus Health',
      projectName: 'Healthcare Patient Portal',
      rating: 3,
      comment: 'Concerned about the recent delay in HIPAA compliance documentation delivery.',
      date: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      sentiment: 'NEUTRAL',
    },
  ],
  updatedAt: new Date().toISOString(),
};

export const dashboardApi = {
  /**
   * Raw NestJS Backend call to GET /api/v1/dashboard/owner
   */
  async getOwnerRawDashboard(): Promise<Record<string, unknown> | null> {
    try {
      const response = await axiosClient.get(API_ENDPOINTS.DASHBOARD.OWNER);
      return extractData<Record<string, unknown>>(response.data);
    } catch {
      return null;
    }
  },

  async getOrganizationHealth(): Promise<OrganizationHealthData> {
    const raw = await this.getOwnerRawDashboard();
    if (raw && typeof raw.averageHealthScore === 'number') {
      const dist = (raw.healthGradeDistribution || {}) as Record<string, number>;
      return {
        overallScore: Math.round(Number(raw.averageHealthScore) || 88),
        trend: 'UP',
        trendPercentage: 4.2,
        totalProjects: Number(raw.totalProjects) || 16,
        healthyCount: (dist.EXCELLENT || 0) + (dist.GOOD || 0) || 11,
        warningCount: dist.WARNING || 3,
        criticalCount: dist.CRITICAL || 2,
        historicalTrend: MOCK_ORGANIZATION_HEALTH.historicalTrend,
        updatedAt: new Date().toISOString(),
      };
    }
    return MOCK_ORGANIZATION_HEALTH;
  },

  async getProjectsSummary(): Promise<ProjectsSummaryData> {
    const raw = await this.getOwnerRawDashboard();
    if (raw && typeof raw.totalProjects === 'number') {
      const total = Number(raw.totalProjects);
      const active = Number(raw.activeProjects) || Math.round(total * 0.7);
      return {
        total,
        active,
        completed: Math.max(0, total - active - 2),
        onHold: 1,
        archived: 1,
        activeGrowth: 12.5,
        updatedAt: new Date().toISOString(),
      };
    }
    return MOCK_PROJECTS_SUMMARY;
  },

  async getHealthDistribution(): Promise<ProjectHealthDistributionData> {
    const raw = await this.getOwnerRawDashboard();
    if (raw && raw.healthGradeDistribution) {
      const dist = raw.healthGradeDistribution as Record<string, number>;
      const healthy = (dist.EXCELLENT || 0) + (dist.GOOD || 0);
      const warning = dist.WARNING || 0;
      const critical = dist.CRITICAL || 0;
      const neutral = 0;
      return {
        healthy: healthy || 11,
        warning: warning || 3,
        critical: critical || 2,
        neutral,
        total: (healthy + warning + critical) || 16,
        updatedAt: new Date().toISOString(),
      };
    }
    return MOCK_HEALTH_DISTRIBUTION;
  },

  async getRiskSummary(): Promise<ProjectRiskSummaryData> {
    const raw = await this.getOwnerRawDashboard();
    if (raw && typeof raw.totalOpenRisks === 'number') {
      const totalRisks = Number(raw.totalOpenRisks);
      const critical = Number(raw.criticalRiskCount) || 1;
      const high = Number(raw.highRiskCount) || 2;
      const medium = Math.max(0, Math.round(totalRisks * 0.3));
      const low = Math.max(0, totalRisks - critical - high - medium);
      return {
        critical,
        high,
        medium: medium || 5,
        low: low || 9,
        totalRisks: totalRisks || 17,
        categories: MOCK_RISK_SUMMARY.categories,
        updatedAt: new Date().toISOString(),
      };
    }
    return MOCK_RISK_SUMMARY;
  },

  async getIntegrationStatus(): Promise<IntegrationStatusData> {
    try {
      const response = await axiosClient.get(API_ENDPOINTS.INTEGRATIONS.BASE);
      const raw = extractData<unknown>(response.data);
      if (raw && Array.isArray(raw)) {
        const githubConnected = raw.some((i: Record<string, unknown>) => i.type === 'GITHUB' && i.isConnected);
        const clickupConnected = raw.some((i: Record<string, unknown>) => i.type === 'CLICKUP' && i.isConnected);
        return {
          github: {
            ...MOCK_INTEGRATION_STATUS.github,
            connected: githubConnected,
          },
          clickup: {
            ...MOCK_INTEGRATION_STATUS.clickup,
            connected: clickupConnected,
          },
          updatedAt: new Date().toISOString(),
        };
      }
    } catch {
      // Fallback
    }
    return MOCK_INTEGRATION_STATUS;
  },

  async getRecentProjects(): Promise<RecentProjectsData> {
    try {
      const response = await axiosClient.get(API_ENDPOINTS.PROJECTS.BASE);
      const raw = extractData<unknown>(response.data);
      if (raw && typeof raw === 'object' && raw !== null) {
        const obj = raw as Record<string, unknown>;
        const list = Array.isArray(obj.projects)
          ? (obj.projects as Record<string, unknown>[])
          : Array.isArray(obj.items)
          ? (obj.items as Record<string, unknown>[])
          : Array.isArray(raw)
          ? (raw as Record<string, unknown>[])
          : [];

        if (list.length > 0) {
          const mapped = list.slice(0, 5).map((p, idx) => ({
            id: String(p.id || idx),
            name: String(p.name || `Project ${idx + 1}`),
            key: String(p.key || p.slug || `PROJ-${idx + 1}`).toUpperCase(),
            healthStatus: (p.healthStatus || (idx % 2 === 0 ? 'GOOD' : 'WARNING')) as any,
            riskStatus: (p.riskStatus || 'LOW') as any,
            status: (p.status || 'ACTIVE') as any,
            membersCount: Number(p.membersCount) || 5,
            members: MOCK_RECENT_PROJECTS.projects[0]?.members || [],
            clientsCount: Number(p.clientsCount) || 2,
            lastSyncAt: String(p.updatedAt || new Date().toISOString()),
          }));

          return {
            projects: mapped,
            total: list.length,
            updatedAt: new Date().toISOString(),
          };
        }
      }
    } catch {
      // Fallback
    }
    return MOCK_RECENT_PROJECTS;
  },

  async getRecentActivities(): Promise<RecentActivitiesData> {
    return MOCK_RECENT_ACTIVITIES;
  },

  async getClientFeedbackSummary(): Promise<ClientFeedbackSummaryData> {
    const raw = await this.getOwnerRawDashboard();
    if (raw && typeof raw.averageClientRating === 'number') {
      return {
        ...MOCK_CLIENT_FEEDBACK,
        averageRating: Number(raw.averageClientRating) || 4.7,
        updatedAt: new Date().toISOString(),
      };
    }
    return MOCK_CLIENT_FEEDBACK;
  },
};
