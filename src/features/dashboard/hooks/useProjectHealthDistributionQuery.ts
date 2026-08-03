import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../api/dashboardApi';
import { DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';

export function useProjectHealthDistributionQuery() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.HEALTH_DISTRIBUTION,
    queryFn: () => dashboardApi.getHealthDistribution(),
    staleTime: 2 * 60 * 1000,
  });
}
