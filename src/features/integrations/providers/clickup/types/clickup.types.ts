export interface ClickUpWorkspace {
  id: string | number;
  name: string;
  color?: string;
  avatarUrl?: string;
  membersCount?: number;
}

export interface ClickUpSpace {
  id: string | number;
  workspaceId: string | number;
  name: string;
  isPrivate?: boolean;
  color?: string;
  statuses?: { status: string; color: string }[];
}

export interface ClickUpFolder {
  id: string | number;
  spaceId: string | number;
  name: string;
  isHidden?: boolean;
  listsCount?: number;
}

export interface ClickUpList {
  id: string | number;
  folderId?: string | number;
  spaceId: string | number;
  name: string;
  taskCount?: number;
  archived?: boolean;
  status?: string;
}

export interface ClickUpResourceMapping {
  id: string | number;
  projectId: string | number;
  integrationId: string | number;
  externalResourceId: string;
  name: string;
  workspaceName?: string;
  spaceName?: string;
  folderName?: string;
  listName?: string;
  taskCount?: number;
  syncedTaskCount?: number;
  isMapped: boolean;
  status: 'SYNCED' | 'OUT_OF_SYNC' | 'FAILED' | 'NOT_MAPPED';
  lastSyncAt?: string;
}

export interface ClickUpSyncStatusData {
  status: 'IDLE' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED';
  startedAt?: string;
  completedAt?: string;
  totalTasks: number;
  syncedTasks: number;
  createdCount: number;
  updatedCount: number;
  skippedCount: number;
  failedCount: number;
}

export interface ClickUpSyncHistoryEntry {
  id: string | number;
  integrationId?: string | number;
  startedAt: string;
  completedAt?: string;
  durationSeconds?: number;
  status: 'SUCCESS' | 'FAILED' | 'IN_PROGRESS';
  created: number;
  updated: number;
  skipped: number;
  failed: number;
  errorMessage?: string;
}

export interface MapClickUpListPayload {
  projectId: string | number;
  integrationId: string | number;
  resourceType: 'CLICKUP_LIST';
  externalResourceId: string;
  name: string;
  workspaceId?: string | number;
  spaceId?: string | number;
  folderId?: string | number;
}
