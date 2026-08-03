import axiosClient from '@/shared/api/axiosClient';
import {
  AssignProjectMemberPayload,
  ProjectMember,
  ProjectMemberListResponse,
  ProjectMemberQueryParams,
  ProjectRoleOption,
  UpdateProjectMemberPayload,
  UserSummary,
} from '@/features/project-members/types';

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

export const projectMembersApiService = {
  /**
   * Fetch members assigned to a specific project
   */
  async getProjectMembers(
    projectId: string | number,
    params?: ProjectMemberQueryParams
  ): Promise<ProjectMemberListResponse> {
    const queryParams: Record<string, unknown> = {};
    if (params?.search) queryParams.search = params.search;
    if (params?.roleId) queryParams.roleId = params.roleId;
    if (params?.status && params.status !== 'ALL') queryParams.status = params.status;
    if (params?.page) queryParams.page = params.page;
    if (params?.limit) queryParams.limit = params.limit;

    const response = await axiosClient.get(`/projects/${projectId}/members`, {
      params: queryParams,
    });
    const rawData = extractData<unknown>(response.data);

    if (!rawData) {
      return { members: [], total: 0 };
    }

    if (Array.isArray(rawData)) {
      return { members: rawData as ProjectMember[], total: rawData.length };
    }

    if (typeof rawData === 'object' && rawData !== null) {
      const obj = rawData as Record<string, unknown>;
      if (Array.isArray(obj.members)) {
        return {
          members: obj.members as ProjectMember[],
          total: (obj.total as number) || obj.members.length,
          page: obj.page as number,
          limit: obj.limit as number,
        };
      }
      if (Array.isArray(obj.items)) {
        return {
          members: obj.items as ProjectMember[],
          total: (obj.total as number) || obj.items.length,
        };
      }
    }

    return { members: [], total: 0 };
  },

  /**
   * Fetch all users in the organization (for adding to a project)
   */
  async getOrganizationUsers(): Promise<UserSummary[]> {
    try {
      const response = await axiosClient.get('/users');
      const rawData = extractData<unknown>(response.data);

      if (Array.isArray(rawData)) {
        return rawData as UserSummary[];
      }

      if (typeof rawData === 'object' && rawData !== null) {
        const obj = rawData as Record<string, unknown>;
        if (Array.isArray(obj.users)) {
          return obj.users as UserSummary[];
        }
        if (Array.isArray(obj.items)) {
          return obj.items as UserSummary[];
        }
      }

      return [];
    } catch {
      return [];
    }
  },

  /**
   * Fetch available project roles
   */
  async getProjectRoles(): Promise<ProjectRoleOption[]> {
    try {
      const response = await axiosClient.get('/project-roles');
      const rawData = extractData<unknown>(response.data);

      if (Array.isArray(rawData)) {
        return rawData as ProjectRoleOption[];
      }

      if (typeof rawData === 'object' && rawData !== null) {
        const obj = rawData as Record<string, unknown>;
        if (Array.isArray(obj.roles)) {
          return obj.roles as ProjectRoleOption[];
        }
        if (Array.isArray(obj.items)) {
          return obj.items as ProjectRoleOption[];
        }
      }

      return [];
    } catch {
      return [];
    }
  },

  /**
   * Add / assign an existing user to a project
   */
  async addProjectMember(
    projectId: string | number,
    payload: AssignProjectMemberPayload
  ): Promise<ProjectMember> {
    const response = await axiosClient.post(`/projects/${projectId}/members`, payload);
    return extractData<ProjectMember>(response.data);
  },

  /**
   * Update a project member assignment (role, allocation, active status)
   */
  async updateProjectMember(
    projectId: string | number,
    memberId: string | number,
    payload: Partial<UpdateProjectMemberPayload>
  ): Promise<ProjectMember> {
    const response = await axiosClient.patch(`/projects/${projectId}/members/${memberId}`, payload);
    return extractData<ProjectMember>(response.data);
  },

  /**
   * Soft remove member from project
   */
  async removeProjectMember(
    projectId: string | number,
    memberId: string | number
  ): Promise<void> {
    await axiosClient.delete(`/projects/${projectId}/members/${memberId}`);
  },

  /**
   * Get all projects assigned to a specific user (for member profile drawer stats)
   */
  async getUserProjects(userId: string | number): Promise<{ total: number }> {
    try {
      const response = await axiosClient.get(`/users/${userId}/projects`);
      const rawData = extractData<unknown>(response.data);

      if (Array.isArray(rawData)) {
        return { total: rawData.length };
      }

      if (typeof rawData === 'object' && rawData !== null) {
        const obj = rawData as Record<string, unknown>;
        if (typeof obj.total === 'number') {
          return { total: obj.total };
        }
        if (Array.isArray(obj.projects) || Array.isArray(obj.members)) {
          const arr = (obj.projects || obj.members) as unknown[];
          return { total: arr.length };
        }
      }

      return { total: 0 };
    } catch {
      return { total: 0 };
    }
  },
};
