import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { integrationsApiService } from '@/features/integrations/services';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useUnmapRepository(projectId: string | number) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: (resourceId) => integrationsApiService.unmapRepository(projectId, resourceId),
    onSuccess: () => {
      toast.success('Repository Unmapped');
      queryClient.invalidateQueries({
        queryKey: ['projects', String(projectId), 'resources'],
      });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while unmapping repository.');
    },
  });
}
