import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '@/shared/api/axiosClient';
import { API_ENDPOINTS } from '@/shared/constants/api.constants';
import { parseApiError } from '@/shared/utils/apiErrorParser';
import { useAuthStore } from '@/shared/stores/authStore';
import { UserProfile, UpdateProfilePayload, ChangePasswordPayload } from '../types/profile.types';

// ---------------------------------------------------------------------------
// Query Keys
// ---------------------------------------------------------------------------
export const PROFILE_QUERY_KEYS = {
  ALL: ['profile'] as const,
  DETAIL: ['profile', 'detail'] as const,
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function extractData<T>(responseData: unknown): T {
  if (!responseData || typeof responseData !== 'object') return responseData as T;
  const obj = responseData as Record<string, unknown>;
  if ('result' in obj && obj.result !== undefined && obj.result !== null) return obj.result as T;
  if ('data' in obj && obj.data !== undefined && obj.data !== null) return obj.data as T;
  return responseData as T;
}

// ---------------------------------------------------------------------------
// API Calls
// ---------------------------------------------------------------------------
async function fetchProfile(): Promise<UserProfile> {
  const response = await axiosClient.get(API_ENDPOINTS.USERS.PROFILE);
  return extractData<UserProfile>(response.data);
}

async function updateProfile(payload: UpdateProfilePayload, avatar?: File): Promise<UserProfile> {
  if (avatar) {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) formData.append(key, String(value));
    });
    formData.append('avatar', avatar);
    const response = await axiosClient.patch(API_ENDPOINTS.USERS.UPDATE, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return extractData<UserProfile>(response.data);
  }
  const response = await axiosClient.patch(API_ENDPOINTS.USERS.UPDATE, payload);
  return extractData<UserProfile>(response.data);
}

async function changePassword(payload: ChangePasswordPayload): Promise<{ message: string }> {
  const response = await axiosClient.post(API_ENDPOINTS.USERS.CHANGE_PASSWORD, {
    oldPassword: payload.oldPassword,
    newPassword: payload.newPassword,
  });
  return extractData<{ message: string }>(response.data) ?? { message: 'Password changed successfully.' };
}

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------
export function useProfileQuery() {
  return useQuery<UserProfile, Error>({
    queryKey: PROFILE_QUERY_KEYS.DETAIL,
    queryFn: fetchProfile,
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation<UserProfile, Error, { payload: UpdateProfilePayload; avatar?: File }>({
    mutationFn: ({ payload, avatar }) => updateProfile(payload, avatar),
    onSuccess: (data) => {
      queryClient.setQueryData(PROFILE_QUERY_KEYS.DETAIL, data);
      // Sync display name in auth store
      const user = useAuthStore.getState().user;
      if (user) {
        const nameParts = (data.name || '').split(' ');
        setUser({
          ...user,
          firstName: nameParts[0] ?? user.firstName,
          lastName: nameParts.slice(1).join(' ') || user.lastName,
          avatarUrl: data.avatar?.url ?? data.avatarUrl ?? user.avatarUrl,
        });
      }
      toast.success('Profile updated successfully!');
    },
    onError: (error: unknown) => {
      toast.error(parseApiError(error));
    },
  });
}

export function useChangePasswordMutation() {
  return useMutation<{ message: string }, Error, ChangePasswordPayload>({
    mutationFn: changePassword,
    onSuccess: (data) => {
      toast.success(data.message || 'Password changed successfully!');
    },
    onError: (error: unknown) => {
      toast.error(parseApiError(error));
    },
  });
}
