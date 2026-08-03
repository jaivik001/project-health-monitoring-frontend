import { useQuery } from '@tanstack/react-query';
import { healthApi } from '../api/healthApi';
import { HEALTH_QUERY_KEYS } from '../constants/health.constants';

export function useLatestHealthQuery(projectId: string | number) {
  return useQuery({
    queryKey: HEALTH_QUERY_KEYS.LATEST(projectId),
    queryFn: () => healthApi.getProjectHealth(projectId),
    enabled: Boolean(projectId),
    staleTime: 2 * 60 * 1000,
  });
}
