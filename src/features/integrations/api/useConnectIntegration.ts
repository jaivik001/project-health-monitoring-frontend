import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { integrationsApiService } from '@/features/integrations/services';
import { ConnectIntegrationPayload, OrganizationIntegration } from '@/features/integrations/types';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useConnectIntegration(orgId?: string | number) {
  const queryClient = useQueryClient();

  return useMutation<OrganizationIntegration, Error, ConnectIntegrationPayload>({
    mutationFn: (payload) => integrationsApiService.connectIntegration(payload),
    onSuccess: () => {
      toast.success('GitHub Connected');
      if (orgId) {
        queryClient.invalidateQueries({
          queryKey: ['organization', String(orgId), 'integrations'],
        });
      }
      queryClient.invalidateQueries({ queryKey: ['integration-providers'] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while connecting integration.');
    },
  });
}
