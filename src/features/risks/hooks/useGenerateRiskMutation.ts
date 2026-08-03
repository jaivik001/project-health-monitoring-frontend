import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { riskApi } from '../api/riskApi';
import { RISK_QUERY_KEYS } from '../constants/risk.constants';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useGenerateRiskMutation(projectId: string | number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => riskApi.generateProjectRisk(projectId),
    onSuccess: () => {
      toast.success('Risk Snapshot generated successfully');
      queryClient.invalidateQueries({ queryKey: RISK_QUERY_KEYS.ALL(projectId) });
    },
    onError: (error: unknown) => {
      const message = parseApiError(error);
      toast.error(message || 'Failed to generate Risk Snapshot');
    },
  });
}
