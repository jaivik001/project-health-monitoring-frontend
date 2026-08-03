import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { clickupApiService } from '@/features/integrations/providers/clickup/services';
import { OrganizationIntegration } from '@/features/integrations/types';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useConnectClickUp(orgId?: string | number) {
  const queryClient = useQueryClient();

  return useMutation<OrganizationIntegration, Error, string | number>({
    mutationFn: (organizationId) => clickupApiService.connectClickUp(organizationId),
    onSuccess: () => {
      toast.success('ClickUp Connected');
      if (orgId) {
        queryClient.invalidateQueries({
          queryKey: ['organization', String(orgId), 'integrations'],
        });
      }
      queryClient.invalidateQueries({ queryKey: ['integration-providers'] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while connecting ClickUp.');
    },
  });
}
