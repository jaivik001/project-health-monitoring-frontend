import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { healthApi } from '../api/healthApi';
import { HEALTH_QUERY_KEYS } from '../constants/health.constants';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useGenerateHealthMutation(projectId: string | number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => healthApi.generateProjectHealth(projectId),
    onSuccess: () => {
      toast.success('Health Snapshot generated successfully');
      queryClient.invalidateQueries({ queryKey: HEALTH_QUERY_KEYS.ALL(projectId) });
    },
    onError: (error: unknown) => {
      const message = parseApiError(error);
      toast.error(message || 'Failed to generate Health Snapshot');
    },
  });
}
