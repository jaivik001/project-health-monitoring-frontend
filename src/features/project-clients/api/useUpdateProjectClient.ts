import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { projectClientsApiService } from '@/features/project-clients/services';
import { ProjectClient, UpdateProjectClientPayload } from '@/features/project-clients/types';
import { PROJECT_CLIENTS_QUERY_KEY } from './useProjectClients';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useUpdateProjectClient(projectId: string | number) {
  const queryClient = useQueryClient();

  return useMutation<ProjectClient, Error, UpdateProjectClientPayload>({
    mutationFn: ({ id, ...payload }) =>
      projectClientsApiService.updateProjectClient(projectId, id, payload),
    onSuccess: () => {
      toast.success('Client Updated Successfully');
      queryClient.invalidateQueries({ queryKey: PROJECT_CLIENTS_QUERY_KEY(projectId) });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while updating project client.');
    },
  });
}
