import { useQuery } from '@tanstack/react-query';
import { riskApi } from '../api/riskApi';
import { RISK_QUERY_KEYS } from '../constants/risk.constants';

export function useTopRiskContributorsQuery(projectId: string | number) {
  return useQuery({
    queryKey: RISK_QUERY_KEYS.CONTRIBUTORS(projectId),
    queryFn: () => riskApi.getTopContributors(projectId),
    enabled: Boolean(projectId),
    staleTime: 2 * 60 * 1000,
  });
}
