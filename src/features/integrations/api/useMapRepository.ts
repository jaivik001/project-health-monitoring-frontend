import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { integrationsApiService } from '@/features/integrations/services';
import { MapRepositoryPayload, RepositoryResource } from '@/features/integrations/types';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useMapRepository(projectId: string | number) {
  const queryClient = useQueryClient();

  return useMutation<RepositoryResource, Error, MapRepositoryPayload>({
    mutationFn: (payload) => integrationsApiService.mapRepository(projectId, payload),
    onSuccess: () => {
      toast.success('Repository Mapped');
      queryClient.invalidateQueries({
        queryKey: ['projects', String(projectId), 'resources'],
      });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while mapping repository.');
    },
  });
}
