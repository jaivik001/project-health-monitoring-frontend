import { ProjectPriority, ProjectStatus, ProjectWorkspaceTab } from '@/features/projects/types';

export interface SelectOption<T = string> {
  label: string;
  value: T;
}

export const PROJECT_STATUSES: SelectOption<ProjectStatus>[] = [
  { label: 'Planning', value: 'PLANNING' },
  { label: 'Active', value: 'ACTIVE' },
  { label: 'On Hold', value: 'ON_HOLD' },
  { label: 'Completed', value: 'COMPLETED' },
  { label: 'Archived', value: 'ARCHIVED' },
];

export const PROJECT_PRIORITIES: SelectOption<ProjectPriority>[] = [
  { label: 'Low', value: 'LOW' },
  { label: 'Medium', value: 'MEDIUM' },
  { label: 'High', value: 'HIGH' },
  { label: 'Critical', value: 'CRITICAL' },
];

export interface WorkspaceTabConfig {
  id: ProjectWorkspaceTab;
  label: string;
  isPlaceholder?: boolean;
}

export const WORKSPACE_TABS: WorkspaceTabConfig[] = [
  { id: 'overview', label: 'Overview', isPlaceholder: false },
  { id: 'members', label: 'Members', isPlaceholder: false },
  { id: 'clients', label: 'Clients', isPlaceholder: false },
  { id: 'integrations', label: 'Integrations', isPlaceholder: false },
  { id: 'health', label: 'Health Scorecards', isPlaceholder: false },
  { id: 'risks', label: 'Risks & Vulnerabilities', isPlaceholder: false },
  { id: 'feedback', label: 'Feedback', isPlaceholder: false },
  { id: 'reports', label: 'Reports & Analytics', isPlaceholder: true },
  { id: 'settings', label: 'Settings', isPlaceholder: false },
];

export const PRESET_COLORS = [
  { label: 'Indigo', value: '#4F46E5' },
  { label: 'Emerald', value: '#10B981' },
  { label: 'Amber', value: '#F59E0B' },
  { label: 'Rose', value: '#F43F5E' },
  { label: 'Cyan', value: '#06B6D4' },
  { label: 'Purple', value: '#8B5CF6' },
  { label: 'Slate', value: '#64748B' },
];

export const DEFAULT_PAGE_SIZE = 10;
