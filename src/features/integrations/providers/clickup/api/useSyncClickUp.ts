import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { clickupApiService } from '@/features/integrations/providers/clickup/services';
import { parseApiError } from '@/shared/utils/apiErrorParser';

interface SyncClickUpTarget {
  integrationId?: string | number;
  projectId?: string | number;
}

export function useSyncClickUp() {
  const queryClient = useQueryClient();

  return useMutation<unknown, Error, SyncClickUpTarget>({
    mutationFn: ({ integrationId, projectId }) => {
      toast.loading('Synchronization Started', { id: 'clickup-sync-toast' });
      return clickupApiService.syncClickUp(integrationId, projectId);
    },
    onSuccess: (_, variables) => {
      toast.success('Synchronization Completed', { id: 'clickup-sync-toast' });
      if (variables.projectId) {
        queryClient.invalidateQueries({
          queryKey: ['projects', String(variables.projectId), 'clickup', 'status'],
        });
      }
      queryClient.invalidateQueries({ queryKey: ['clickup', 'sync-logs'] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Synchronization Failed', { id: 'clickup-sync-toast' });
    },
  });
}
