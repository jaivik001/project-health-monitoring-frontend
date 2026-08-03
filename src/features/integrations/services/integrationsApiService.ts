import axiosClient from '@/shared/api/axiosClient';
import {
  ConnectIntegrationPayload,
  IntegrationProviderConfig,
  MapRepositoryPayload,
  OrganizationIntegration,
  RepositoryResource,
  SyncHistoryQueryParams,
  SyncLogEntry,
} from '@/features/integrations/types';
import { SYSTEM_INTEGRATION_PROVIDERS } from '@/features/integrations/constants';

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

export const integrationsApiService = {
  /**
   * Fetch supported integration platforms / providers
   */
  async getProviders(): Promise<IntegrationProviderConfig[]> {
    try {
      const response = await axiosClient.get('/integration-providers');
      const rawData = extractData<unknown>(response.data);

      if (Array.isArray(rawData) && rawData.length > 0) {
        return (rawData as IntegrationProviderConfig[]).map((p) => ({
          ...p,
          isSupportedInMvp:
            p.isSupportedInMvp ??
            (p.slug === 'github' || p.slug === 'clickup' || p.id === 1 || p.id === 2),
        }));
      }
      return SYSTEM_INTEGRATION_PROVIDERS;
    } catch {
      return SYSTEM_INTEGRATION_PROVIDERS;
    }
  },

  /**
   * List connected integrations for an organization
   */
  async getOrganizationIntegrations(
    organizationId: string | number
  ): Promise<OrganizationIntegration[]> {
    try {
      const numericOrgId = Number(organizationId) && !isNaN(Number(organizationId)) ? Number(organizationId) : 1;
      const response = await axiosClient.get(`/integrations/organization/${numericOrgId}`);
      const rawData = extractData<unknown>(response.data);

      if (Array.isArray(rawData)) {
        return rawData as OrganizationIntegration[];
      }
      return [];
    } catch {
      return [];
    }
  },

  /**
   * Get single integration details
   */
  async getIntegration(id: string | number): Promise<OrganizationIntegration | null> {
    try {
      const numericId = Number(id) && !isNaN(Number(id)) ? Number(id) : id;
      const response = await axiosClient.get(`/integrations/${numericId}`);
      return extractData<OrganizationIntegration>(response.data);
    } catch {
      return null;
    }
  },

  /**
   * Connect a new provider integration
   */
  async connectIntegration(payload: ConnectIntegrationPayload): Promise<OrganizationIntegration> {
    const numericOrgId = Number(payload.organizationId) && !isNaN(Number(payload.organizationId)) ? Number(payload.organizationId) : 1;
    const numericProviderId = Number(payload.providerId) && !isNaN(Number(payload.providerId)) ? Number(payload.providerId) : 1;

    const response = await axiosClient.post('/integrations/connect', {
      ...payload,
      organizationId: numericOrgId,
      providerId: numericProviderId,
    });
    return extractData<OrganizationIntegration>(response.data);
  },

  /**
   * Disconnect an integration
   */
  async disconnectIntegration(id: string | number): Promise<void> {
    await axiosClient.delete(`/integrations/${id}`);
  },

  /**
   * Trigger manual sync for an integration or project
   */
  async syncIntegration(
    integrationId?: string | number,
    projectId?: string | number
  ): Promise<unknown> {
    if (projectId) {
      const response = await axiosClient.post(`/projects/${projectId}/github/sync`, {
        forceFullSync: true,
      });
      return extractData<unknown>(response.data);
    }

    const response = await axiosClient.post(`/integrations/${integrationId}/sync`);
    return extractData<unknown>(response.data);
  },

  /**
   * Get GitHub activity & sync status for a project workspace
   */
  async getProjectGitHubStatus(projectId: string | number): Promise<unknown> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/github/status`);
      return extractData<unknown>(response.data);
    } catch {
      return null;
    }
  },

  /**
   * List mapped repositories for a project workspace
   */
  async getRepositories(projectId: string | number): Promise<RepositoryResource[]> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/resources`);
      const rawData = extractData<unknown>(response.data);

      if (Array.isArray(rawData)) {
        return rawData as RepositoryResource[];
      }
      return [];
    } catch {
      return [];
    }
  },

  /**
   * Map an external repository to a project workspace
   */
  async mapRepository(
    projectId: string | number,
    payload: MapRepositoryPayload
  ): Promise<RepositoryResource> {
    const response = await axiosClient.post(`/projects/${projectId}/resources`, payload);
    return extractData<RepositoryResource>(response.data);
  },

  /**
   * Unmap a repository from a project workspace
   */
  async unmapRepository(
    projectId: string | number,
    resourceId: string | number
  ): Promise<void> {
    await axiosClient.delete(`/projects/${projectId}/resources/${resourceId}`);
  },

  /**
   * Fetch integration sync history logs
   */
  async getSyncHistory(params?: SyncHistoryQueryParams): Promise<SyncLogEntry[]> {
    try {
      const queryParams: Record<string, unknown> = {};
      if (params?.integrationId) queryParams.integrationId = params.integrationId;
      if (params?.projectId) queryParams.projectId = params.projectId;
      if (params?.status && params.status !== 'ALL') queryParams.status = params.status;
      if (params?.page) queryParams.page = params.page;
      if (params?.limit) queryParams.limit = params.limit;

      const response = await axiosClient.get('/integration-sync-logs', {
        params: queryParams,
      });
      const rawData = extractData<unknown>(response.data);

      if (Array.isArray(rawData)) {
        return rawData as SyncLogEntry[];
      }
      if (typeof rawData === 'object' && rawData !== null) {
        const obj = rawData as Record<string, unknown>;
        if (Array.isArray(obj.logs)) {
          return obj.logs as SyncLogEntry[];
        }
        if (Array.isArray(obj.items)) {
          return obj.items as SyncLogEntry[];
        }
      }

      return [];
    } catch {
      return [];
    }
  },
};
