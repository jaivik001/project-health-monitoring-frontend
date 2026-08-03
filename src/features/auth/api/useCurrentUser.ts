import { useQuery } from '@tanstack/react-query';
import { authApiService } from '../services/authApiService';
import { useAuthStore } from '../store/authStore';

export function useCurrentUser() {
  const { accessToken, setUser, clearSession } = useAuthStore();

  return useQuery({
    queryKey: ['currentUser', accessToken],
    queryFn: async () => {
      const user = await authApiService.getProfile();
      setUser(user);
      return user;
    },
    enabled: Boolean(accessToken),
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 15 * 60 * 1000,
    retry: false,
    meta: {
      onError: () => {
        clearSession();
      },
    },
  });
}
