import { DashboardRole, WidgetConfig } from '../types/dashboard.types';

export const DASHBOARD_QUERY_KEYS = {
  ALL: ['dashboard'] as const,
  ORGANIZATION_HEALTH: ['dashboard', 'organization-health'] as const,
  PROJECTS_SUMMARY: ['dashboard', 'projects-summary'] as const,
  HEALTH_DISTRIBUTION: ['dashboard', 'health-distribution'] as const,
  RISK_SUMMARY: ['dashboard', 'risk-summary'] as const,
  INTEGRATION_STATUS: ['dashboard', 'integration-status'] as const,
  RECENT_PROJECTS: ['dashboard', 'recent-projects'] as const,
  RECENT_ACTIVITIES: ['dashboard', 'recent-activities'] as const,
  CLIENT_FEEDBACK: ['dashboard', 'client-feedback'] as const,
};

export const DEFAULT_OWNER_LAYOUT: WidgetConfig[] = [
  { id: 'ORGANIZATION_HEALTH', span: 'col-span-2', order: 1, enabled: true },
  { id: 'PROJECTS_SUMMARY', span: 'col-span-2', order: 2, enabled: true },
  { id: 'PROJECT_HEALTH_DISTRIBUTION', span: 'col-span-2', order: 3, enabled: true },
  { id: 'PROJECT_RISK_SUMMARY', span: 'col-span-2', order: 4, enabled: true },
  { id: 'INTEGRATION_STATUS', span: 'col-span-2', order: 5, enabled: true },
  { id: 'CLIENT_FEEDBACK_SUMMARY', span: 'col-span-2', order: 6, enabled: true },
  { id: 'RECENT_PROJECTS', span: 'col-span-4', order: 7, enabled: true },
  { id: 'RECENT_ACTIVITIES', span: 'col-span-4', order: 8, enabled: true },
];

export const DEFAULT_MANAGER_LAYOUT: WidgetConfig[] = [
  { id: 'PROJECTS_SUMMARY', span: 'col-span-2', order: 1, enabled: true },
  { id: 'PROJECT_HEALTH_DISTRIBUTION', span: 'col-span-2', order: 2, enabled: true },
  { id: 'PROJECT_RISK_SUMMARY', span: 'col-span-2', order: 3, enabled: true },
  { id: 'RECENT_PROJECTS', span: 'col-span-4', order: 4, enabled: true },
  { id: 'RECENT_ACTIVITIES', span: 'col-span-4', order: 5, enabled: true },
];

export const DEFAULT_DEVELOPER_LAYOUT: WidgetConfig[] = [
  { id: 'PROJECT_HEALTH_DISTRIBUTION', span: 'col-span-2', order: 1, enabled: true },
  { id: 'INTEGRATION_STATUS', span: 'col-span-2', order: 2, enabled: true },
  { id: 'RECENT_ACTIVITIES', span: 'col-span-4', order: 3, enabled: true },
];

export const DEFAULT_CLIENT_LAYOUT: WidgetConfig[] = [
  { id: 'ORGANIZATION_HEALTH', span: 'col-span-2', order: 1, enabled: true },
  { id: 'CLIENT_FEEDBACK_SUMMARY', span: 'col-span-2', order: 2, enabled: true },
  { id: 'RECENT_PROJECTS', span: 'col-span-4', order: 3, enabled: true },
];

export const ROLE_LAYOUT_MAP: Record<DashboardRole, WidgetConfig[]> = {
  OWNER: DEFAULT_OWNER_LAYOUT,
  PROJECT_MANAGER: DEFAULT_MANAGER_LAYOUT,
  DEVELOPER: DEFAULT_DEVELOPER_LAYOUT,
  CLIENT: DEFAULT_CLIENT_LAYOUT,
};

export const ROLE_DISPLAY_NAMES: Record<DashboardRole, { label: string; description: string }> = {
  OWNER: { label: 'Owner Dashboard', description: 'Executive summary & high-level health metrics' },
  PROJECT_MANAGER: { label: 'Project Manager Dashboard', description: 'Project tracking & team progress' },
  DEVELOPER: { label: 'Developer Dashboard', description: 'Git activity & issue resolution' },
  CLIENT: { label: 'Client Dashboard', description: 'Milestones, deliverables & feedback' },
};
