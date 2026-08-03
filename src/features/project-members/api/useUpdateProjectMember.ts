import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { projectMembersApiService } from '@/features/project-members/services';
import { ProjectMember, UpdateProjectMemberPayload } from '@/features/project-members/types';
import { PROJECT_MEMBERS_QUERY_KEY } from './useProjectMembers';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useUpdateProjectMember(projectId: string | number) {
  const queryClient = useQueryClient();

  return useMutation<ProjectMember, Error, UpdateProjectMemberPayload>({
    mutationFn: ({ id, ...payload }) =>
      projectMembersApiService.updateProjectMember(projectId, id, payload),
    onSuccess: () => {
      toast.success('Member Updated Successfully');
      queryClient.invalidateQueries({ queryKey: PROJECT_MEMBERS_QUERY_KEY(projectId) });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while updating project member.');
    },
  });
}
