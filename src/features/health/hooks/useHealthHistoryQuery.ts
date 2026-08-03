import { useQuery } from '@tanstack/react-query';
import { healthApi } from '../api/healthApi';
import { HEALTH_QUERY_KEYS } from '../constants/health.constants';

export function useHealthHistoryQuery(projectId: string | number, limit = 30) {
  return useQuery({
    queryKey: HEALTH_QUERY_KEYS.HISTORY(projectId),
    queryFn: () => healthApi.getHealthHistory(projectId, limit),
    enabled: Boolean(projectId),
    staleTime: 2 * 60 * 1000,
  });
}
