import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { projectClientsApiService } from '@/features/project-clients/services';
import { PROJECT_CLIENTS_QUERY_KEY } from './useProjectClients';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useRemoveProjectClient(projectId: string | number) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: (clientId) => projectClientsApiService.removeProjectClient(projectId, clientId),
    onSuccess: () => {
      toast.success('Client Removed Successfully');
      queryClient.invalidateQueries({ queryKey: PROJECT_CLIENTS_QUERY_KEY(projectId) });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while removing project client.');
    },
  });
}
