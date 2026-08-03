import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { projectApiService } from '@/features/projects/services';
import { Project } from '@/features/projects/types';
import { PROJECTS_QUERY_KEY } from './useProjects';
import { PROJECT_DETAILS_QUERY_KEY } from './useProject';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useArchiveProject() {
  const queryClient = useQueryClient();

  return useMutation<Project, Error, string | number>({
    mutationFn: (id) => projectApiService.archiveProject(id),
    onSuccess: (data) => {
      toast.success('Project Archived Successfully');
      queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: PROJECT_DETAILS_QUERY_KEY(data.id) });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while archiving project.');
    },
  });
}
