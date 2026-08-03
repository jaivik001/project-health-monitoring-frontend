import { useQuery } from '@tanstack/react-query';
import { clickupApiService } from '@/features/integrations/providers/clickup/services';

export function useClickUpWorkspaces(isConnected = true) {
  return useQuery({
    queryKey: ['clickup', 'workspaces'],
    queryFn: () => clickupApiService.getWorkspaces(),
    enabled: isConnected,
    staleTime: 5 * 60 * 1000,
  });
}
