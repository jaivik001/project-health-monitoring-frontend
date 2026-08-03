import axiosClient from '@/shared/api/axiosClient';
import { API_ENDPOINTS } from '@/shared/constants/api.constants';
import {
  CreateProjectPayload,
  Project,
  ProjectListResponse,
  ProjectQueryParams,
  UpdateProjectPayload,
} from '@/features/projects/types';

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

export const projectApiService = {
  /**
   * Fetch all projects with search, filter, sorting, and pagination
   */
  async getProjects(params?: ProjectQueryParams): Promise<ProjectListResponse> {
    const queryParams: Record<string, unknown> = {};

    if (params?.keyword) queryParams.keyword = params.keyword;
    if (params?.status && params.status !== 'ALL') queryParams.status = params.status;
    if (params?.priority && params.priority !== 'ALL') queryParams.priority = params.priority;
    if (params?.page) queryParams.page = params.page;
    if (params?.limit) queryParams.limit = params.limit;
    if (params?.sortBy) queryParams.sortBy = params.sortBy;
    if (params?.sortOrder) queryParams.sortOrder = params.sortOrder;

    const response = await axiosClient.get(API_ENDPOINTS.PROJECTS.BASE, { params: queryParams });
    const rawData = extractData<unknown>(response.data);

    if (!rawData) {
      return { projects: [], total: 0 };
    }

    if (Array.isArray(rawData)) {
      return { projects: rawData as Project[], total: rawData.length };
    }

    if (typeof rawData === 'object' && rawData !== null) {
      const obj = rawData as Record<string, unknown>;
      if (Array.isArray(obj.projects)) {
        return {
          projects: obj.projects as Project[],
          total: (obj.total as number) || obj.projects.length,
          page: obj.page as number,
          limit: obj.limit as number,
        };
      }
      if (Array.isArray(obj.items)) {
        return {
          projects: obj.items as Project[],
          total: (obj.total as number) || obj.items.length,
        };
      }
    }

    return { projects: [], total: 0 };
  },

  /**
   * Get single project by ID
   */
  async getProject(id: string | number): Promise<Project> {
    if (!id || id === 'undefined') {
      throw new Error('Project ID is required');
    }
    const response = await axiosClient.get(API_ENDPOINTS.PROJECTS.BY_ID(id));
    return extractData<Project>(response.data);
  },

  /**
   * Create a new Project
   */
  async createProject(payload: CreateProjectPayload): Promise<Project> {
    const response = await axiosClient.post(API_ENDPOINTS.PROJECTS.BASE, payload);
    return extractData<Project>(response.data);
  },

  /**
   * Update an existing Project
   */
  async updateProject(id: string | number, payload: Partial<UpdateProjectPayload>): Promise<Project> {
    if (!id || id === 'undefined') {
      throw new Error('Project ID is required to update project');
    }
    const response = await axiosClient.patch(API_ENDPOINTS.PROJECTS.BY_ID(id), payload);
    return extractData<Project>(response.data);
  },

  /**
   * Archive a Project
   */
  async archiveProject(id: string | number): Promise<Project> {
    if (!id || id === 'undefined') {
      throw new Error('Project ID is required to archive project');
    }
    const response = await axiosClient.patch(`${API_ENDPOINTS.PROJECTS.BY_ID(id)}/archive`);
    return extractData<Project>(response.data);
  },

  /**
   * Delete a Project
   */
  async deleteProject(id: string | number): Promise<void> {
    if (!id || id === 'undefined') {
      throw new Error('Project ID is required to delete project');
    }
    await axiosClient.delete(API_ENDPOINTS.PROJECTS.BY_ID(id));
  },
};
