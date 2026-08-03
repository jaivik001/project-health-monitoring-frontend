import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useCurrentUser } from '../api/useCurrentUser';

export function useAuthSession() {
  const { accessToken, user, organization, isAuthenticated, isLoading } = useAuthStore();
  const { isFetching, error } = useCurrentUser();

  useEffect(() => {
    if (error) {
      useAuthStore.getState().clearSession();
    }
  }, [error]);

  return {
    accessToken,
    user,
    organization,
    isAuthenticated,
    isInitializing: isLoading || (Boolean(accessToken) && isFetching && !user),
  };
}
