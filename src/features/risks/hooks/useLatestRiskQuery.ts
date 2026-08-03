import { useQuery } from '@tanstack/react-query';
import { riskApi } from '../api/riskApi';
import { RISK_QUERY_KEYS } from '../constants/risk.constants';

export function useLatestRiskQuery(projectId: string | number) {
  return useQuery({
    queryKey: RISK_QUERY_KEYS.LATEST(projectId),
    queryFn: () => riskApi.getProjectRisks(projectId),
    enabled: Boolean(projectId),
    staleTime: 2 * 60 * 1000,
  });
}
