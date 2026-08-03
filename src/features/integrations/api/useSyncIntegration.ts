import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { integrationsApiService } from '@/features/integrations/services';
import { parseApiError } from '@/shared/utils/apiErrorParser';

interface SyncTargetPayload {
  integrationId?: string | number;
  projectId?: string | number;
}

export function useSyncIntegration() {
  const queryClient = useQueryClient();

  return useMutation<unknown, Error, SyncTargetPayload>({
    mutationFn: ({ integrationId, projectId }) => {
      toast.loading('Synchronization Started', { id: 'sync-toast' });
      return integrationsApiService.syncIntegration(integrationId, projectId);
    },
    onSuccess: (_, variables) => {
      toast.success('Synchronization Completed', { id: 'sync-toast' });
      if (variables.projectId) {
        queryClient.invalidateQueries({
          queryKey: ['projects', String(variables.projectId), 'resources'],
        });
      }
      queryClient.invalidateQueries({ queryKey: ['integration-sync-logs'] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Synchronization Failed', { id: 'sync-toast' });
    },
  });
}
