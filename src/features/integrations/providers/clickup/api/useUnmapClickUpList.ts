import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { clickupApiService } from '@/features/integrations/providers/clickup/services';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useUnmapClickUpList(projectId: string | number) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: (resourceId) => clickupApiService.unmapList(projectId, resourceId),
    onSuccess: () => {
      toast.success('List Unmapped');
      queryClient.invalidateQueries({
        queryKey: ['projects', String(projectId), 'resources'],
      });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while unmapping ClickUp list.');
    },
  });
}
