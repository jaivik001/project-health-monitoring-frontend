import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { clickupApiService } from '@/features/integrations/providers/clickup/services';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useDisconnectClickUp(orgId?: string | number) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: (integrationId) => clickupApiService.disconnectClickUp(integrationId),
    onSuccess: () => {
      toast.success('ClickUp Disconnected');
      if (orgId) {
        queryClient.invalidateQueries({
          queryKey: ['organization', String(orgId), 'integrations'],
        });
      }
      queryClient.invalidateQueries({ queryKey: ['integration-providers'] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while disconnecting ClickUp.');
    },
  });
}
