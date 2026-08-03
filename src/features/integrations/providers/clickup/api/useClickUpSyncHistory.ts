import { useQuery } from '@tanstack/react-query';
import { clickupApiService } from '@/features/integrations/providers/clickup/services';

export function useClickUpSyncHistory(integrationId?: string | number) {
  return useQuery({
    queryKey: ['clickup', 'sync-logs', String(integrationId)],
    queryFn: () => clickupApiService.getSyncHistory(integrationId),
    staleTime: 60 * 1000,
  });
}
