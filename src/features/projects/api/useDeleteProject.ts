import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { projectApiService } from '@/features/projects/services';
import { PROJECTS_QUERY_KEY } from './useProjects';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: (id) => projectApiService.deleteProject(id),
    onSuccess: () => {
      toast.success('Project Deleted Successfully');
      queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while deleting project.');
    },
  });
}
