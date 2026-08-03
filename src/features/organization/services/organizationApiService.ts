import axiosClient from '@/shared/api/axiosClient';
import { API_ENDPOINTS } from '@/shared/constants/api.constants';
import {
  CreateOrganizationPayload,
  Organization,
  UpdateOrganizationPayload,
  UploadLogoResponse,
} from '@/features/organization/types';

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

export const organizationApiService = {
  /**
   * Fetch current user's active organization details (GET /organizations)
   */
  async getOrganization(): Promise<Organization | null> {
    try {
      const response = await axiosClient.get(API_ENDPOINTS.ORGANIZATIONS.CURRENT);
      const data = extractData<unknown>(response.data);

      if (!data) return null;

      if (Array.isArray(data)) {
        return data.length > 0 ? (data[0] as Organization) : null;
      }

      if (typeof data === 'object' && data !== null) {
        const obj = data as Record<string, unknown>;
        if (Array.isArray(obj.organizations)) {
          return obj.organizations.length > 0 ? (obj.organizations[0] as Organization) : null;
        }
        if (Array.isArray(obj.items)) {
          return obj.items.length > 0 ? (obj.items[0] as Organization) : null;
        }
        if ('id' in obj || 'name' in obj) {
          return obj as unknown as Organization;
        }
      }

      return null;
    } catch {
      return null;
    }
  },

  /**
   * Fetch specific organization by ID
   */
  async getOrganizationById(id: string | number): Promise<Organization> {
    if (!id || id === 'undefined') {
      throw new Error('Organization ID is required');
    }
    const response = await axiosClient.get(API_ENDPOINTS.ORGANIZATIONS.BY_ID(id));
    return extractData<Organization>(response.data);
  },

  /**
   * Create a new Organization workspace
   */
  async createOrganization(payload: CreateOrganizationPayload): Promise<Organization> {
    const response = await axiosClient.post(API_ENDPOINTS.ORGANIZATIONS.CREATE, payload);
    return extractData<Organization>(response.data);
  },

  /**
   * Update existing Organization details
   */
  async updateOrganization(id: string | number, payload: Partial<UpdateOrganizationPayload>): Promise<Organization> {
    if (!id || id === 'undefined') {
      throw new Error('Organization ID is required to update organization profile.');
    }
    const response = await axiosClient.patch(API_ENDPOINTS.ORGANIZATIONS.UPDATE(id), payload);
    return extractData<Organization>(response.data);
  },

  /**
   * Upload Organization Logo Image File (PNG, JPG, JPEG <= 2MB)
   */
  async uploadOrganizationLogo(file: File): Promise<UploadLogoResponse> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', 'organizations/logos');

    const response = await axiosClient.post('/media/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    const data = extractData<{ url?: string; logoUrl?: string; id?: number; mediaId?: number }>(response.data);
    return {
      logoUrl: data.url || data.logoUrl || '',
      logoMediaId: data.id || data.mediaId,
    };
  },
};
