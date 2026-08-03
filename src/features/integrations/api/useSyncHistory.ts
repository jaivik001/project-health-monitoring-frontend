import { useQuery } from '@tanstack/react-query';
import { integrationsApiService } from '@/features/integrations/services';
import { SyncHistoryQueryParams } from '@/features/integrations/types';

export function useSyncHistory(params?: SyncHistoryQueryParams) {
  return useQuery({
    queryKey: ['integration-sync-logs', params],
    queryFn: () => integrationsApiService.getSyncHistory(params),
    staleTime: 60 * 1000,
  });
}
