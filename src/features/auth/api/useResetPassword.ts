import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authApiService } from '../services/authApiService';
import { ResetPasswordPayload } from '../types/auth.types';
import { AUTH_MESSAGES } from '../constants/auth.constants';
import { ROUTES } from '../../../shared/constants/routes.constants';
import { parseApiError } from '../../../shared/utils/apiErrorParser';

export function useResetPassword() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (payload: ResetPasswordPayload) => authApiService.resetPassword(payload),
    onSuccess: () => {
      toast.success(AUTH_MESSAGES.RESET_PASSWORD_SUCCESS);
      navigate(ROUTES.PUBLIC.LOGIN, { replace: true });
    },
    onError: (error: unknown) => {
      const message = parseApiError(error);
      toast.error(message || AUTH_MESSAGES.UNEXPECTED_ERROR);
    },
  });
}
