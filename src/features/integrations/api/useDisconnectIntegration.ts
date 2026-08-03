import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { integrationsApiService } from '@/features/integrations/services';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useDisconnectIntegration(orgId?: string | number) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: (integrationId) => integrationsApiService.disconnectIntegration(integrationId),
    onSuccess: () => {
      toast.success('GitHub Disconnected');
      if (orgId) {
        queryClient.invalidateQueries({
          queryKey: ['organization', String(orgId), 'integrations'],
        });
      }
      queryClient.invalidateQueries({ queryKey: ['integration-providers'] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while disconnecting integration.');
    },
  });
}
