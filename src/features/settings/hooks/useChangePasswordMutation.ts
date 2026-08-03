import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { settingsApi } from '../api/settingsApi';
import { ChangePasswordPayload } from '../types/settings.types';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useChangePasswordMutation() {
  return useMutation({
    mutationFn: (payload: ChangePasswordPayload) => settingsApi.changePassword(payload),
    onSuccess: (data) => {
      toast.success(data.message || 'Password changed successfully');
    },
    onError: (error) => {
      toast.error(parseApiError(error));
    },
  });
}
