import {
  ClickUpWorkspace,
  ClickUpSpace,
  ClickUpFolder,
  ClickUpList,
} from '@/features/integrations/providers/clickup/types';

export const CLICKUP_BRAND_COLOR = '#7B68EE';

export const MOCK_CLICKUP_WORKSPACES: ClickUpWorkspace[] = [
  { id: 'ws_101', name: 'Engineering Workspace', color: '#7B68EE', membersCount: 14 },
  { id: 'ws_102', name: 'Product Delivery Hub', color: '#00C9A7', membersCount: 8 },
];

export const MOCK_CLICKUP_SPACES: ClickUpSpace[] = [
  { id: 'sp_201', workspaceId: 'ws_101', name: 'SaaS Platform Development', color: '#7B68EE' },
  { id: 'sp_202', workspaceId: 'ws_101', name: 'Infrastructure & DevOps', color: '#FF8080' },
  { id: 'sp_203', workspaceId: 'ws_102', name: 'Mobile App Delivery', color: '#845EC2' },
];

export const MOCK_CLICKUP_FOLDERS: ClickUpFolder[] = [
  { id: 'fl_301', spaceId: 'sp_201', name: 'Sprint 2026 Deliverables', listsCount: 4 },
  { id: 'fl_302', spaceId: 'sp_201', name: 'Backlog & Epic Features', listsCount: 3 },
  { id: 'fl_303', spaceId: 'sp_202', name: 'Cloud Pipelines & Monitoring', listsCount: 2 },
];

export const MOCK_CLICKUP_LISTS: ClickUpList[] = [
  { id: 'ls_401', folderId: 'fl_301', spaceId: 'sp_201', name: 'Frontend Architecture Tasks', taskCount: 42 },
  { id: 'ls_402', folderId: 'fl_301', spaceId: 'sp_201', name: 'Backend API Microservices', taskCount: 38 },
  { id: 'ls_403', folderId: 'fl_302', spaceId: 'sp_201', name: 'Core Platform Backlog', taskCount: 84 },
  { id: 'ls_404', folderId: 'fl_303', spaceId: 'sp_202', name: 'Kubernetes Cluster Setup', taskCount: 19 },
];
