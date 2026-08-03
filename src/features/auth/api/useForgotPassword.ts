import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { authApiService } from '../services/authApiService';
import { ForgotPasswordPayload } from '../types/auth.types';
import { AUTH_MESSAGES } from '../constants/auth.constants';
import { parseApiError } from '../../../shared/utils/apiErrorParser';

export function useForgotPassword() {
  return useMutation({
    mutationFn: (payload: ForgotPasswordPayload) => authApiService.forgotPassword(payload),
    onSuccess: () => {
      toast.success(AUTH_MESSAGES.FORGOT_PASSWORD_SUCCESS);
    },
    onError: (error: unknown) => {
      const message = parseApiError(error);
      toast.error(message || AUTH_MESSAGES.UNEXPECTED_ERROR);
    },
  });
}
