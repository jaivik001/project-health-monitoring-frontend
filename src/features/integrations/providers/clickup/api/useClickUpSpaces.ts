import { useQuery } from '@tanstack/react-query';
import { clickupApiService } from '@/features/integrations/providers/clickup/services';

export function useClickUpSpaces(workspaceId?: string | number | null) {
  return useQuery({
    queryKey: ['clickup', 'workspaces', String(workspaceId), 'spaces'],
    queryFn: () => clickupApiService.getSpaces(workspaceId!),
    enabled: Boolean(workspaceId),
    staleTime: 5 * 60 * 1000,
  });
}
