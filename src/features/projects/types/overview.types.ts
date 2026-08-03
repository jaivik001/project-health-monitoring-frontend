import { RiskStatusType, ProjectStatusType } from '@/features/dashboard/types';

export interface ProjectHeaderInfo {
  id: string | number;
  name: string;
  key: string;
  description?: string;
  status: ProjectStatusType;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  createdAt: string;
  updatedAt: string;
  startDate?: string;
  endDate?: string;
  owner: {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
  };
  projectManager: {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
  };
  logoUrl?: string;
}

export interface ProjectSummaryCardsData {
  healthScore: number;
  healthGrade: string;
  riskLevel: RiskStatusType;
  totalOpenRisks: number;
  totalMembers: number;
  totalClients: number;
  connectedIntegrationsCount: number;
  githubConnected: boolean;
  clickupConnected: boolean;
  lastSyncAt: string;
}

export interface CategoryHealthScore {
  categoryName: string;
  score: number;
  weight: number;
}

export interface OpenRiskEventItem {
  id: string;
  title: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  currentValue: number;
  thresholdValue: number;
}

export interface ProjectHealthAndRiskData {
  healthSummary: {
    overallScore: number;
    healthGrade: string;
    riskLevel: RiskStatusType;
    calculatedAt: string;
    categoryScores: CategoryHealthScore[];
  };
  riskSummary: {
    overallRiskScore: number;
    riskLevel: RiskStatusType;
    totalOpenRisks: number;
    criticalRiskCount: number;
    highRiskCount: number;
    openEvents: OpenRiskEventItem[];
  };
  updatedAt: string;
}

export interface ProjectMetricsSummaryData {
  commitCount: number;
  completedTasks: number;
  totalTasks: number;
  pullRequestMerged: number;
  velocity: number;
  codeQualityScore: number;
  openIssuesCount: number;
  updatedAt: string;
}

export interface ProjectIntegrationStatusData {
  github: {
    connected: boolean;
    repoName?: string;
    branch?: string;
    lastCommitAt?: string;
    openPullRequestsCount: number;
    status: 'HEALTHY' | 'SYNCING' | 'ERROR' | 'DISCONNECTED';
  };
  clickup: {
    connected: boolean;
    workspaceName?: string;
    listName?: string;
    syncedTasksCount: number;
    lastSyncAt?: string;
    status: 'HEALTHY' | 'SYNCING' | 'ERROR' | 'DISCONNECTED';
  };
  updatedAt: string;
}

export interface OverviewTeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  email: string;
}

export interface OverviewClientContact {
  id: string;
  name: string;
  companyName: string;
  role: string;
  avatarUrl?: string;
  email: string;
}

export interface ProjectTeamAndClientsData {
  members: OverviewTeamMember[];
  clients: OverviewClientContact[];
  updatedAt: string;
}

export type OverviewActivityEventType =
  | 'GITHUB_SYNC'
  | 'CLICKUP_SYNC'
  | 'REPO_MAPPING'
  | 'TASK_SYNC'
  | 'CLIENT_FEEDBACK'
  | 'HEALTH_GENERATED'
  | 'RISK_GENERATED';

export interface ProjectActivityItem {
  id: string;
  type: OverviewActivityEventType;
  title: string;
  description: string;
  timestamp: string;
  actor: {
    name: string;
    avatarUrl?: string;
  };
  status: 'SUCCESS' | 'WARNING' | 'FAILED' | 'INFO';
}

export interface ProjectActivitiesData {
  activities: ProjectActivityItem[];
  total: number;
  updatedAt: string;
}

export interface ProjectFeedbackOverviewItem {
  id: string;
  clientName: string;
  clientAvatar?: string;
  rating: number;
  submittedDate: string;
  commentPreview: string;
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
}

export interface ProjectFeedbackSummaryOverviewData {
  averageRating: number;
  totalFeedbacks: number;
  feedbacks: ProjectFeedbackOverviewItem[];
  updatedAt: string;
}

export interface ProjectDeadlineItem {
  id: string;
  taskTitle: string;
  dueDate: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW' | 'CRITICAL';
  status: 'IN_PROGRESS' | 'TODO' | 'IN_REVIEW' | 'OVERDUE';
  assignee?: {
    name: string;
    avatarUrl?: string;
  };
}

export interface ProjectDeadlinesData {
  deadlines: ProjectDeadlineItem[];
  total: number;
  updatedAt: string;
}

// Complete Dashboard Response DTO matching backend GET /api/v1/dashboard/projects/:projectId
export interface ProjectBackendDashboardDto {
  projectId: number;
  projectName: string;
  projectSlug: string;
  status: ProjectStatusType;
  healthSummary?: {
    overallScore: number;
    healthGrade: string;
    riskLevel: RiskStatusType;
    calculatedAt?: string;
    categoryScores?: CategoryHealthScore[];
  };
  riskSummary?: {
    overallRiskScore: number;
    riskLevel: RiskStatusType;
    totalOpenRisks: number;
    criticalRiskCount: number;
    highRiskCount: number;
    openEvents?: OpenRiskEventItem[];
  };
  metricsSummary?: {
    commitCount?: number;
    completedTasks?: number;
    totalTasks?: number;
    pullRequestMerged?: number;
    velocity?: number;
    codeQualityScore?: number;
    openIssuesCount?: number;
  };
  feedbackSummary?: {
    averageRating?: number;
    totalSubmissions?: number;
    latestComment?: string;
  };
  cached?: boolean;
}
