import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { projectMembersApiService } from '@/features/project-members/services';
import { AssignProjectMemberPayload, ProjectMember } from '@/features/project-members/types';
import { PROJECT_MEMBERS_QUERY_KEY } from './useProjectMembers';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useAddProjectMember(projectId: string | number) {
  const queryClient = useQueryClient();

  return useMutation<ProjectMember, Error, AssignProjectMemberPayload>({
    mutationFn: (payload) => projectMembersApiService.addProjectMember(projectId, payload),
    onSuccess: () => {
      toast.success('Member Added Successfully');
      queryClient.invalidateQueries({ queryKey: PROJECT_MEMBERS_QUERY_KEY(projectId) });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while adding project member.');
    },
  });
}
