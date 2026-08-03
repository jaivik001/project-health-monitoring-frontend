import { useQuery } from '@tanstack/react-query';
import { clickupApiService } from '@/features/integrations/providers/clickup/services';

export function useClickUpSyncStatus(projectId?: string | number) {
  return useQuery({
    queryKey: ['projects', String(projectId), 'clickup', 'status'],
    queryFn: () => clickupApiService.getSyncStatus(projectId!),
    enabled: Boolean(projectId && projectId !== 'undefined'),
    staleTime: 60 * 1000,
  });
}
