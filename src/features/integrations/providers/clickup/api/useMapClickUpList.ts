import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { clickupApiService } from '@/features/integrations/providers/clickup/services';
import { ClickUpResourceMapping, MapClickUpListPayload } from '@/features/integrations/providers/clickup/types';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useMapClickUpList(projectId: string | number) {
  const queryClient = useQueryClient();

  return useMutation<ClickUpResourceMapping, Error, MapClickUpListPayload>({
    mutationFn: (payload) => clickupApiService.mapList(projectId, payload),
    onSuccess: () => {
      toast.success('List Mapped');
      queryClient.invalidateQueries({
        queryKey: ['projects', String(projectId), 'resources'],
      });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while mapping ClickUp list.');
    },
  });
}
