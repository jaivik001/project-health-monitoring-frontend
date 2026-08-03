import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { accountApi } from '../api/accountApi';
import { ACCOUNT_QUERY_KEYS } from '../constants/account.constants';
import { UpdateProfilePayload } from '../types/account.types';
import { useAuthStore } from '@/shared/stores/authStore';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();
  const { user, setUser } = useAuthStore();

  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) => accountApi.updateProfile(payload),
    onSuccess: (updatedProfile) => {
      toast.success('Profile updated successfully');
      queryClient.invalidateQueries({ queryKey: ACCOUNT_QUERY_KEYS.PROFILE });

      if (user) {
        // Only update fields that exist on AuthUser
        setUser({
          ...user,
          firstName: updatedProfile.firstName,
          lastName: updatedProfile.lastName,
          avatarUrl: updatedProfile.avatarUrl || user.avatarUrl,
        });
      }
    },
    onError: (error) => {
      toast.error(parseApiError(error));
    },
  });
}
