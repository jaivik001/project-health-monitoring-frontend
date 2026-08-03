import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { projectApiService } from '@/features/projects/services';
import { Project, UpdateProjectPayload } from '@/features/projects/types';
import { PROJECTS_QUERY_KEY } from './useProjects';
import { PROJECT_DETAILS_QUERY_KEY } from './useProject';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation<Project, Error, UpdateProjectPayload>({
    mutationFn: ({ id, ...payload }) => projectApiService.updateProject(id, payload),
    onSuccess: (data) => {
      toast.success('Project Updated Successfully');
      queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: PROJECT_DETAILS_QUERY_KEY(data.id) });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while updating project.');
    },
  });
}
