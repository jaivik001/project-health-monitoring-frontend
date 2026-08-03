import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authApiService } from '../services/authApiService';
import { organizationApiService } from '../../organization/services/organizationApiService';
import { useAuthStore } from '../store/authStore';
import { useOrganizationStore } from '../../organization/store/organizationStore';
import { LoginCredentials } from '../types/auth.types';
import { AUTH_MESSAGES } from '../constants/auth.constants';
import { ROUTES } from '../../../shared/constants/routes.constants';
import { parseApiError } from '../../../shared/utils/apiErrorParser';

export function useLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const loginStore = useAuthStore((state) => state.login);
  const setCurrentOrganization = useOrganizationStore((state) => state.setCurrentOrganization);

  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      // 1. Post credentials -> Receive Access Token
      const loginResponse = await authApiService.login(credentials);
      const token = loginResponse.accessToken;

      if (!token) {
        throw new Error('No access token received from server.');
      }

      // Temporary save token to enable request interceptor for profile & organization calls
      useAuthStore.getState().login(token, loginResponse.user || {
        id: '',
        email: credentials.email,
        firstName: '',
        lastName: '',
        role: 'OWNER',
      });

      // 2. Fetch authenticated user profile
      const userProfile = await authApiService.getProfile();

      // 3. Store User Profile in Auth State
      loginStore(token, userProfile);

      // 4. Check if Organization exists (GET /organizations)
      const organization = await organizationApiService.getOrganization();
      if (organization) {
        setCurrentOrganization(organization);
      }

      return { token, user: userProfile, organization };
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      toast.success(AUTH_MESSAGES.LOGIN_SUCCESS);

      // Explicit target check if redirected from ProtectedRoute
      const from = (location.state as { from?: { pathname?: string } })?.from?.pathname;

      if (from && from !== ROUTES.PUBLIC.LOGIN) {
        navigate(from, { replace: true });
        return;
      }

      // Onboarding Flow Check:
      // If organization exists -> Navigate to Dashboard
      // If organization does not exist -> Navigate to Organization Setup
      if (data.organization) {
        navigate(ROUTES.PROTECTED.DASHBOARD, { replace: true });
      } else {
        navigate(ROUTES.PROTECTED.ORGANIZATION_SETUP, { replace: true });
      }
    },
    onError: (error: unknown) => {
      const message = parseApiError(error);
      toast.error(message || AUTH_MESSAGES.UNAUTHORIZED);
    },
  });
}
