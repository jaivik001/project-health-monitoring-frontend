import { useQuery } from '@tanstack/react-query';
import { riskApi } from '../api/riskApi';
import { RISK_QUERY_KEYS } from '../constants/risk.constants';

export function useRiskEventsQuery(projectId: string | number, status?: string) {
  return useQuery({
    queryKey: RISK_QUERY_KEYS.EVENTS(projectId, status),
    queryFn: () => riskApi.getRiskEvents(projectId, status),
    enabled: Boolean(projectId),
    staleTime: 2 * 60 * 1000,
  });
}
