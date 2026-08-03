import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authApiService } from '../services/authApiService';
import { useAuthStore } from '../store/authStore';
import { AUTH_MESSAGES } from '../constants/auth.constants';
import { ROUTES } from '../../../shared/constants/routes.constants';

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);

  return useMutation({
    mutationFn: () => authApiService.logout(),
    onSettled: () => {
      clearSession();
      queryClient.clear();
      toast.success(AUTH_MESSAGES.LOGOUT_SUCCESS);
      navigate(ROUTES.PUBLIC.LOGIN, { replace: true });
    },
  });
}
