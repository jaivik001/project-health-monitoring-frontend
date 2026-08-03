import { ReactNode, useEffect, useState } from 'react';
import { useAuthStore } from '../../features/auth/store/authStore';
import { authApiService } from '../../features/auth/services/authApiService';
import { tokenUtils } from '../../features/auth/utils/tokenUtils';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { login, clearSession } = useAuthStore();
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    async function initAuth() {
      const storedToken = tokenUtils.getAccessToken();
      if (storedToken) {
        try {
          // Fetch authenticated user profile on app load
          const userProfile = await authApiService.getProfile();
          login(storedToken, userProfile);
        } catch {
          clearSession();
        }
      } else {
        clearSession();
      }
      setIsInitializing(false);
    }

    initAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Initializing Session...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
