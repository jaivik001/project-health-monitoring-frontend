import axiosClient from '@/shared/api/axiosClient';
import {
  AssignProjectClientPayload,
  OrganizationClientUser,
  ProjectClient,
  ProjectClientListResponse,
  ProjectClientQueryParams,
  UpdateProjectClientPayload,
} from '@/features/project-clients/types';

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

export const projectClientsApiService = {
  /**
   * Fetch clients assigned to a specific project
   */
  async getProjectClients(
    projectId: string | number,
    params?: ProjectClientQueryParams
  ): Promise<ProjectClientListResponse> {
    const queryParams: Record<string, unknown> = {};
    if (params?.search) queryParams.search = params.search;
    if (params?.status && params.status !== 'ALL') queryParams.status = params.status;
    if (params?.page) queryParams.page = params.page;
    if (params?.limit) queryParams.limit = params.limit;

    const response = await axiosClient.get(`/projects/${projectId}/clients`, {
      params: queryParams,
    });
    const rawData = extractData<unknown>(response.data);

    if (!rawData) {
      return { clients: [], total: 0 };
    }

    if (Array.isArray(rawData)) {
      return { clients: rawData as ProjectClient[], total: rawData.length };
    }

    if (typeof rawData === 'object' && rawData !== null) {
      const obj = rawData as Record<string, unknown>;
      if (Array.isArray(obj.clients)) {
        return {
          clients: obj.clients as ProjectClient[],
          total: (obj.total as number) || obj.clients.length,
          page: obj.page as number,
          limit: obj.limit as number,
        };
      }
      if (Array.isArray(obj.items)) {
        return {
          clients: obj.items as ProjectClient[],
          total: (obj.total as number) || obj.items.length,
        };
      }
    }

    return { clients: [], total: 0 };
  },

  /**
   * Fetch all organization users with role CLIENT
   */
  async getOrganizationClients(): Promise<OrganizationClientUser[]> {
    try {
      const response = await axiosClient.get('/users', {
        params: { role: 'CLIENT' },
      });
      const rawData = extractData<unknown>(response.data);

      let usersList: OrganizationClientUser[] = [];

      if (Array.isArray(rawData)) {
        usersList = rawData as OrganizationClientUser[];
      } else if (typeof rawData === 'object' && rawData !== null) {
        const obj = rawData as Record<string, unknown>;
        if (Array.isArray(obj.users)) {
          usersList = obj.users as OrganizationClientUser[];
        } else if (Array.isArray(obj.items)) {
          usersList = obj.items as OrganizationClientUser[];
        }
      }

      // Filter users to ensure CLIENT role if not already filtered by backend
      return usersList.filter(
        (u) => !u.role || u.role.toUpperCase() === 'CLIENT' || u.role.toUpperCase() === 'ORGANIZATION_CLIENT'
      );
    } catch {
      return [];
    }
  },

  /**
   * Assign an existing client user to a project
   */
  async assignProjectClient(
    projectId: string | number,
    payload: AssignProjectClientPayload
  ): Promise<ProjectClient> {
    const response = await axiosClient.post(`/projects/${projectId}/clients`, payload);
    return extractData<ProjectClient>(response.data);
  },

  /**
   * Update project client assignment details (clientType, active status, feedback permission)
   */
  async updateProjectClient(
    projectId: string | number,
    clientId: string | number,
    payload: Partial<UpdateProjectClientPayload>
  ): Promise<ProjectClient> {
    const response = await axiosClient.patch(`/projects/${projectId}/clients/${clientId}`, payload);
    return extractData<ProjectClient>(response.data);
  },

  /**
   * Soft remove client from project
   */
  async removeProjectClient(
    projectId: string | number,
    clientId: string | number
  ): Promise<void> {
    await axiosClient.delete(`/projects/${projectId}/clients/${clientId}`);
  },

  /**
   * Get all projects assigned to a specific client user (for profile drawer stats)
   */
  async getClientProjects(userId: string | number): Promise<{ total: number }> {
    try {
      const response = await axiosClient.get(`/users/${userId}/client-projects`);
      const rawData = extractData<unknown>(response.data);

      if (Array.isArray(rawData)) {
        return { total: rawData.length };
      }

      if (typeof rawData === 'object' && rawData !== null) {
        const obj = rawData as Record<string, unknown>;
        if (typeof obj.total === 'number') {
          return { total: obj.total };
        }
        if (Array.isArray(obj.projects) || Array.isArray(obj.clients)) {
          const arr = (obj.projects || obj.clients) as unknown[];
          return { total: arr.length };
        }
      }

      return { total: 0 };
    } catch {
      return { total: 0 };
    }
  },
};
