import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { accountApi } from '../api/accountApi';
import { ChangePasswordFormData } from '../validation/account.validation';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useChangePasswordMutation() {
  return useMutation({
    mutationFn: (payload: ChangePasswordFormData) => accountApi.changePassword(payload),
    onSuccess: (data) => {
      toast.success(data.message || 'Password changed successfully');
    },
    onError: (error) => {
      toast.error(parseApiError(error));
    },
  });
}
