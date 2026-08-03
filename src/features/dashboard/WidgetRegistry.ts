import { ComponentType } from 'react';
import { WidgetId, GridSpan, BaseWidgetProps } from './types/dashboard.types';
import {
  OrganizationHealthWidget,
  ProjectsSummaryWidget,
  ProjectHealthDistributionWidget,
  ProjectRiskSummaryWidget,
  IntegrationStatusWidget,
  RecentProjectsWidget,
  RecentActivitiesWidget,
  ClientFeedbackSummaryWidget,
} from './widgets';

export interface WidgetRegistryEntry {
  id: WidgetId;
  component: ComponentType<BaseWidgetProps>;
  title: string;
  description: string;
  defaultSpan: GridSpan;
  category: 'EXECUTIVE' | 'PROJECTS' | 'RISKS' | 'INTEGRATIONS' | 'ACTIVITIES';
}

export const WIDGET_REGISTRY: Record<WidgetId, WidgetRegistryEntry> = {
  ORGANIZATION_HEALTH: {
    id: 'ORGANIZATION_HEALTH',
    component: OrganizationHealthWidget,
    title: 'Organization Health Index',
    description: 'Overall organization score, trend, and active project counts',
    defaultSpan: 'col-span-2',
    category: 'EXECUTIVE',
  },
  PROJECTS_SUMMARY: {
    id: 'PROJECTS_SUMMARY',
    component: ProjectsSummaryWidget,
    title: 'Projects Summary',
    description: 'Workspace projects categorized by active, completed, and on-hold status',
    defaultSpan: 'col-span-2',
    category: 'PROJECTS',
  },
  PROJECT_HEALTH_DISTRIBUTION: {
    id: 'PROJECT_HEALTH_DISTRIBUTION',
    component: ProjectHealthDistributionWidget,
    title: 'Project Health Distribution',
    description: 'Donut chart breakdown of healthy, warning, and critical projects',
    defaultSpan: 'col-span-2',
    category: 'PROJECTS',
  },
  PROJECT_RISK_SUMMARY: {
    id: 'PROJECT_RISK_SUMMARY',
    component: ProjectRiskSummaryWidget,
    title: 'Project Risk Summary',
    description: 'Risk severity indicators and top risk category breakdown',
    defaultSpan: 'col-span-2',
    category: 'RISKS',
  },
  INTEGRATION_STATUS: {
    id: 'INTEGRATION_STATUS',
    component: IntegrationStatusWidget,
    title: 'Integration Status',
    description: 'Sync status for GitHub repositories & ClickUp workspaces',
    defaultSpan: 'col-span-2',
    category: 'INTEGRATIONS',
  },
  CLIENT_FEEDBACK_SUMMARY: {
    id: 'CLIENT_FEEDBACK_SUMMARY',
    component: ClientFeedbackSummaryWidget,
    title: 'Client Feedback Summary',
    description: 'Average CSAT rating, NPS score, and recent client reviews',
    defaultSpan: 'col-span-2',
    category: 'EXECUTIVE',
  },
  RECENT_PROJECTS: {
    id: 'RECENT_PROJECTS',
    component: RecentProjectsWidget,
    title: 'Recent Projects Table',
    description: 'Interactive projects status matrix with health badges & members',
    defaultSpan: 'col-span-4',
    category: 'PROJECTS',
  },
  RECENT_ACTIVITIES: {
    id: 'RECENT_ACTIVITIES',
    component: RecentActivitiesWidget,
    title: 'Recent Activity Stream',
    description: 'Live timeline of sync events, health calculations, & feedback',
    defaultSpan: 'col-span-4',
    category: 'ACTIVITIES',
  },
};

export function getWidgetRegistryEntry(id: WidgetId): WidgetRegistryEntry | undefined {
  return WIDGET_REGISTRY[id];
}
