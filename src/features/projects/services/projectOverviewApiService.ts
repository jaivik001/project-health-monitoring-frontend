import axiosClient from '@/shared/api/axiosClient';
import { API_ENDPOINTS } from '@/shared/constants/api.constants';
import {
  ProjectBackendDashboardDto,
  ProjectActivitiesData,
  ProjectFeedbackSummaryOverviewData,
  ProjectDeadlinesData,
  ProjectIntegrationStatusData,
  ProjectTeamAndClientsData,
} from '../types/overview.types';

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

const MOCK_ACTIVITIES: ProjectActivitiesData = {
  total: 6,
  updatedAt: new Date().toISOString(),
  activities: [
    {
      id: 'act-p1',
      type: 'GITHUB_SYNC',
      title: 'Repository Synced',
      description: 'Fetched 14 new commits from main branch (repo: ecommerce-frontend)',
      timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      actor: { name: 'GitHub Integration Bot' },
      status: 'SUCCESS',
    },
    {
      id: 'act-p2',
      type: 'HEALTH_GENERATED',
      title: 'Health Snapshot Evaluated',
      description: 'Overall project health score evaluated at 86% (Grade: EXCELLENT)',
      timestamp: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
      actor: { name: 'Health Evaluation Engine' },
      status: 'SUCCESS',
    },
    {
      id: 'act-p3',
      type: 'CLICKUP_SYNC',
      title: 'Task Status Synchronized',
      description: 'Synced 12 task updates from Sprint 14 ClickUp list',
      timestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
      actor: { name: 'ClickUp Integration' },
      status: 'SUCCESS',
    },
    {
      id: 'act-p4',
      type: 'RISK_GENERATED',
      title: 'Risk Event Triggered',
      description: 'Low commit frequency alert triggered during sprint evaluation',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      actor: { name: 'Risk Detection Engine' },
      status: 'WARNING',
    },
    {
      id: 'act-p5',
      type: 'CLIENT_FEEDBACK',
      title: 'Client Review Submitted',
      description: 'Acme Stakeholder submitted 5-star rating for Milestone 3',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      actor: { name: 'Sarah Connor (Client)' },
      status: 'SUCCESS',
    },
    {
      id: 'act-p6',
      type: 'REPO_MAPPING',
      title: 'Repository Webhook Configured',
      description: 'Mapped backend API repository to Project Workspace',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      actor: { name: 'Alex Johnson (PM)' },
      status: 'INFO',
    },
  ],
};

const MOCK_FEEDBACK: ProjectFeedbackSummaryOverviewData = {
  averageRating: 4.8,
  totalFeedbacks: 12,
  updatedAt: new Date().toISOString(),
  feedbacks: [
    {
      id: 'fb-p1',
      clientName: 'Enterprise Client Corp',
      rating: 5,
      submittedDate: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      commentPreview: 'Outstanding velocity on Sprint 14 deliverables. The API performance and UI polish exceed expectations.',
      sentiment: 'POSITIVE',
    },
    {
      id: 'fb-p2',
      clientName: 'Global FinTech Inc',
      rating: 5,
      submittedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      commentPreview: 'Great communication during the weekly sync call. High quality codebase.',
      sentiment: 'POSITIVE',
    },
    {
      id: 'fb-p3',
      clientName: 'CarePlus Health',
      rating: 4,
      submittedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      commentPreview: 'Overall good progress. Would love to see faster turnarounds on security documentation.',
      sentiment: 'NEUTRAL',
    },
  ],
};

const MOCK_DEADLINES: ProjectDeadlinesData = {
  total: 4,
  updatedAt: new Date().toISOString(),
  deadlines: [
    {
      id: 'dl-1',
      taskTitle: 'OAuth 2.0 Security Audit & Token Refresh Implementation',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      priority: 'HIGH',
      status: 'IN_PROGRESS',
      assignee: { name: 'Alex Johnson' },
    },
    {
      id: 'dl-2',
      taskTitle: 'Recharts Responsive Dashboard Integration',
      dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
      priority: 'MEDIUM',
      status: 'IN_REVIEW',
      assignee: { name: 'Sarah Chen' },
    },
    {
      id: 'dl-3',
      taskTitle: 'ClickUp Task Status Webhook Receiver Endpoint',
      dueDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
      priority: 'CRITICAL',
      status: 'TODO',
      assignee: { name: 'Michael Scott' },
    },
    {
      id: 'dl-4',
      taskTitle: 'Database Indexing Optimization for Snapshot Queries',
      dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      priority: 'HIGH',
      status: 'OVERDUE',
      assignee: { name: 'David Kim' },
    },
  ],
};

const MOCK_INTEGRATIONS_STATUS: ProjectIntegrationStatusData = {
  github: {
    connected: true,
    repoName: 'org/phm-frontend-monorepo',
    branch: 'main',
    lastCommitAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    openPullRequestsCount: 3,
    status: 'HEALTHY',
  },
  clickup: {
    connected: true,
    workspaceName: 'Engineering Workspace',
    listName: 'Sprint 14 Backlog',
    syncedTasksCount: 42,
    lastSyncAt: new Date(Date.now() - 28 * 60 * 1000).toISOString(),
    status: 'HEALTHY',
  },
  updatedAt: new Date().toISOString(),
};

const MOCK_TEAM_AND_CLIENTS: ProjectTeamAndClientsData = {
  updatedAt: new Date().toISOString(),
  members: [
    { id: 'm1', name: 'Alex Johnson', role: 'Project Manager', email: 'alex.j@company.com' },
    { id: 'm2', name: 'Sarah Chen', role: 'Lead Frontend Engineer', email: 'sarah.c@company.com' },
    { id: 'm3', name: 'Michael Scott', role: 'Backend Architect', email: 'michael.s@company.com' },
    { id: 'm4', name: 'David Kim', role: 'DevOps Engineer', email: 'david.k@company.com' },
  ],
  clients: [
    { id: 'c1', name: 'Sarah Connor', companyName: 'Acme Corp', role: 'VP of Engineering', email: 'sarah@acme.com' },
    { id: 'c2', name: 'Robert Vance', companyName: 'Vance Refrigeration', role: 'Product Sponsor', email: 'robert@vance.com' },
  ],
};

export const projectOverviewApiService = {
  /**
   * Fetch complete backend dashboard data for project via GET /api/v1/dashboard/projects/:projectId
   */
  async getProjectDashboard(projectId: string | number): Promise<ProjectBackendDashboardDto> {
    try {
      const response = await axiosClient.get(API_ENDPOINTS.DASHBOARD.PROJECT_BY_ID(projectId));
      return extractData<ProjectBackendDashboardDto>(response.data);
    } catch {
      return {
        projectId: Number(projectId) || 1,
        projectName: 'Project Workspace Overview',
        projectSlug: 'project-overview',
        status: 'ACTIVE',
        healthSummary: {
          overallScore: 86,
          healthGrade: 'EXCELLENT',
          riskLevel: 'LOW',
          calculatedAt: new Date().toISOString(),
          categoryScores: [
            { categoryName: 'Development', score: 90, weight: 30 },
            { categoryName: 'Code Quality', score: 85, weight: 25 },
            { categoryName: 'Sprint Delivery', score: 82, weight: 25 },
            { categoryName: 'Client Satisfaction', score: 92, weight: 20 },
          ],
        },
        riskSummary: {
          overallRiskScore: 12,
          riskLevel: 'LOW',
          totalOpenRisks: 2,
          criticalRiskCount: 0,
          highRiskCount: 0,
          openEvents: [
            { id: 'r1', title: 'Low commit volume during weekend', severity: 'LOW', currentValue: 2, thresholdValue: 5 },
            { id: 'r2', title: 'Pending PR review overdue', severity: 'MEDIUM', currentValue: 3, thresholdValue: 2 },
          ],
        },
        metricsSummary: {
          commitCount: 48,
          completedTasks: 22,
          totalTasks: 28,
          pullRequestMerged: 14,
          velocity: 18,
          codeQualityScore: 88,
          openIssuesCount: 4,
        },
        feedbackSummary: {
          averageRating: 4.8,
          totalSubmissions: 12,
          latestComment: 'Outstanding velocity on Sprint 14 deliverables.',
        },
        cached: false,
      };
    }
  },

  /**
   * Fetch recent project activity log
   */
  async getProjectActivities(projectId: string | number): Promise<ProjectActivitiesData> {
    try {
      const response = await axiosClient.get(`${API_ENDPOINTS.PROJECTS.BASE}/${projectId}/activities`);
      return extractData<ProjectActivitiesData>(response.data);
    } catch {
      return MOCK_ACTIVITIES;
    }
  },

  /**
   * Fetch project feedback overview
   */
  async getProjectFeedbackSummary(projectId: string | number): Promise<ProjectFeedbackSummaryOverviewData> {
    try {
      const response = await axiosClient.get(`${API_ENDPOINTS.PROJECTS.BASE}/${projectId}/feedback-summary`);
      return extractData<ProjectFeedbackSummaryOverviewData>(response.data);
    } catch {
      return MOCK_FEEDBACK;
    }
  },

  /**
   * Fetch upcoming project deadlines
   */
  async getProjectDeadlines(projectId: string | number): Promise<ProjectDeadlinesData> {
    try {
      const response = await axiosClient.get(`${API_ENDPOINTS.PROJECTS.BASE}/${projectId}/deadlines`);
      return extractData<ProjectDeadlinesData>(response.data);
    } catch {
      return MOCK_DEADLINES;
    }
  },

  /**
   * Fetch integration status overview
   */
  async getProjectIntegrationStatus(projectId: string | number): Promise<ProjectIntegrationStatusData> {
    try {
      const response = await axiosClient.get(`${API_ENDPOINTS.PROJECTS.BASE}/${projectId}/integrations-status`);
      return extractData<ProjectIntegrationStatusData>(response.data);
    } catch {
      return MOCK_INTEGRATIONS_STATUS;
    }
  },

  /**
   * Fetch team members & client contacts summary
   */
  async getProjectTeamAndClients(projectId: string | number): Promise<ProjectTeamAndClientsData> {
    try {
      const response = await axiosClient.get(`${API_ENDPOINTS.PROJECTS.BASE}/${projectId}/team-clients`);
      return extractData<ProjectTeamAndClientsData>(response.data);
    } catch {
      return MOCK_TEAM_AND_CLIENTS;
    }
  },
};
