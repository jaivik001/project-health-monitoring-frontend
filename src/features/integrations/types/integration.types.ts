export type IntegrationProviderSlug =
  | 'github'
  | 'clickup'
  | 'jira'
  | 'gitlab'
  | 'azure-devops';

export type IntegrationCategory = 'VCS' | 'PROJECT_MANAGEMENT' | 'CI_CD';

export type IntegrationConnectionStatus = 'CONNECTED' | 'NOT_CONNECTED' | 'COMING_SOON';

export type SyncLogStatus = 'SUCCESS' | 'FAILED' | 'IN_PROGRESS';

export interface IntegrationProviderConfig {
  id: number | string;
  name: string;
  slug: IntegrationProviderSlug;
  category: IntegrationCategory;
  description: string;
  iconName: string;
  isSupportedInMvp: boolean;
  isActive?: boolean;
  authType?: 'OAUTH' | 'TOKEN' | 'API_KEY';
}

export interface OrganizationIntegration {
  id: number | string;
  organizationId: number | string;
  providerId: number | string;
  providerSlug?: IntegrationProviderSlug;
  displayName: string;
  status: 'ACTIVE' | 'INACTIVE' | 'DISCONNECTED';
  accessToken?: string;
  lastSyncAt?: string;
  syncStatus?: 'IDLE' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED';
  createdAt?: string;
  updatedAt?: string;
}

export interface RepositoryResource {
  id: number | string;
  projectId?: number | string;
  integrationId?: number | string;
  externalResourceId: string;
  name: string;
  fullName: string;
  defaultBranch?: string;
  isPrivate?: boolean;
  isMapped?: boolean;
  status?: 'SYNCED' | 'OUT_OF_SYNC' | 'FAILED' | 'NOT_MAPPED';
  lastSyncAt?: string;
  commitCount?: number;
  openPullRequestsCount?: number;
}

export interface SyncLogEntry {
  id: number | string;
  integrationId: number | string;
  providerSlug?: IntegrationProviderSlug;
  status: SyncLogStatus;
  eventType: string;
  itemsProcessed?: number;
  errorMessage?: string;
  triggeredBy?: string;
  createdAt: string;
}

export interface ConnectIntegrationPayload {
  organizationId: number | string;
  providerId: number | string;
  displayName?: string;
  accessToken?: string;
  scope?: string;
}

export interface MapRepositoryPayload {
  projectId: number | string;
  integrationId: number | string;
  resourceType: 'REPOSITORY';
  externalResourceId: string;
  name: string;
  fullName: string;
  defaultBranch?: string;
}

export interface SyncHistoryQueryParams {
  integrationId?: number | string;
  projectId?: number | string;
  status?: SyncLogStatus | 'ALL';
  page?: number;
  limit?: number;
}
