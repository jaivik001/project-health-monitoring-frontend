import { useQuery } from '@tanstack/react-query';
import { riskApi } from '../api/riskApi';
import { RISK_QUERY_KEYS } from '../constants/risk.constants';

export function useRiskHistoryQuery(projectId: string | number, limit = 30) {
  return useQuery({
    queryKey: RISK_QUERY_KEYS.HISTORY(projectId),
    queryFn: () => riskApi.getRiskHistory(projectId, limit),
    enabled: Boolean(projectId),
    staleTime: 2 * 60 * 1000,
  });
}
