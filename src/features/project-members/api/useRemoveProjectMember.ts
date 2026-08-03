import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { projectMembersApiService } from '@/features/project-members/services';
import { PROJECT_MEMBERS_QUERY_KEY } from './useProjectMembers';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useRemoveProjectMember(projectId: string | number) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: (memberId) => projectMembersApiService.removeProjectMember(projectId, memberId),
    onSuccess: () => {
      toast.success('Member Removed Successfully');
      queryClient.invalidateQueries({ queryKey: PROJECT_MEMBERS_QUERY_KEY(projectId) });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while removing project member.');
    },
  });
}
