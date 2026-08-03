export type DashboardRole = 'OWNER' | 'PROJECT_MANAGER' | 'DEVELOPER' | 'CLIENT';

export type WidgetId =
  | 'ORGANIZATION_HEALTH'
  | 'PROJECTS_SUMMARY'
  | 'PROJECT_HEALTH_DISTRIBUTION'
  | 'PROJECT_RISK_SUMMARY'
  | 'INTEGRATION_STATUS'
  | 'RECENT_PROJECTS'
  | 'RECENT_ACTIVITIES'
  | 'CLIENT_FEEDBACK_SUMMARY';

export type GridSpan = 'col-span-1' | 'col-span-2' | 'col-span-3' | 'col-span-4';

export interface WidgetConfig {
  id: WidgetId;
  span: GridSpan;
  order: number;
  enabled: boolean;
}

export interface DashboardLayoutConfig {
  role: DashboardRole;
  widgets: WidgetConfig[];
}

export interface BaseWidgetProps {
  className?: string;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

// Data Models
export type HealthStatusType = 'GOOD' | 'WARNING' | 'DANGER' | 'NEUTRAL';
export type RiskStatusType = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type ProjectStatusType = 'ACTIVE' | 'ON_HOLD' | 'COMPLETED' | 'ARCHIVED';

export interface HealthHistoricalPoint {
  date: string;
  score: number;
  healthy: number;
  warning: number;
  critical: number;
}

export interface OrganizationHealthData {
  overallScore: number;
  trend: 'UP' | 'DOWN' | 'STABLE';
  trendPercentage: number;
  totalProjects: number;
  healthyCount: number;
  warningCount: number;
  criticalCount: number;
  historicalTrend: HealthHistoricalPoint[];
  updatedAt: string;
}

export interface ProjectsSummaryData {
  total: number;
  active: number;
  completed: number;
  onHold: number;
  archived: number;
  activeGrowth: number;
  updatedAt: string;
}

export interface ProjectHealthDistributionData {
  healthy: number;
  warning: number;
  critical: number;
  neutral: number;
  total: number;
  updatedAt: string;
}

export interface RiskCategoryItem {
  category: string;
  count: number;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface ProjectRiskSummaryData {
  high: number;
  medium: number;
  low: number;
  critical: number;
  totalRisks: number;
  categories: RiskCategoryItem[];
  updatedAt: string;
}

export interface ServiceIntegrationItem {
  connected: boolean;
  name: string;
  lastSyncAt: string | null;
  status: 'HEALTHY' | 'SYNCING' | 'ERROR' | 'DISCONNECTED';
  itemsCount: number; // e.g. repos or workspaces count
  errorMessage?: string;
}

export interface IntegrationStatusData {
  github: ServiceIntegrationItem;
  clickup: ServiceIntegrationItem;
  updatedAt: string;
}

export interface DashboardProjectMember {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface DashboardProjectItem {
  id: string;
  name: string;
  key: string;
  healthStatus: HealthStatusType;
  riskStatus: RiskStatusType;
  status: ProjectStatusType;
  members: DashboardProjectMember[];
  membersCount: number;
  clientsCount: number;
  lastSyncAt: string;
}

export interface RecentProjectsData {
  projects: DashboardProjectItem[];
  total: number;
  updatedAt: string;
}

export type ActivityEventType =
  | 'GITHUB_SYNC'
  | 'CLICKUP_SYNC'
  | 'HEALTH_GENERATED'
  | 'RISK_GENERATED'
  | 'FEEDBACK_SUBMITTED';

export interface DashboardActivityItem {
  id: string;
  type: ActivityEventType;
  title: string;
  description: string;
  timestamp: string;
  actor: {
    name: string;
    avatarUrl?: string;
  };
  status: 'SUCCESS' | 'WARNING' | 'FAILED' | 'INFO';
  link?: string;
}

export interface RecentActivitiesData {
  activities: DashboardActivityItem[];
  total: number;
  updatedAt: string;
}

export interface FeedbackItem {
  id: string;
  clientName: string;
  clientAvatar?: string;
  projectName: string;
  rating: number; // 1 to 5
  comment: string;
  date: string;
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
}

export interface ClientFeedbackSummaryData {
  averageRating: number;
  totalFeedbacks: number;
  promoterScore: number;
  ratingDistribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  latestFeedbacks: FeedbackItem[];
  updatedAt: string;
}
