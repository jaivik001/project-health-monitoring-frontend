import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { accountApi } from '../api/accountApi';
import { ACCOUNT_QUERY_KEYS } from '../constants/account.constants';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useUploadProfileImageMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => accountApi.uploadProfileImage(file),
    onSuccess: () => {
      toast.success('Profile picture uploaded successfully');
      queryClient.invalidateQueries({ queryKey: ACCOUNT_QUERY_KEYS.PROFILE });
    },
    onError: (error) => {
      toast.error(parseApiError(error));
    },
  });
}
