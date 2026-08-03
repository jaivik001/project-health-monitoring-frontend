import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../api/dashboardApi';
import { DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';

export function useIntegrationStatusQuery() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.INTEGRATION_STATUS,
    queryFn: () => dashboardApi.getIntegrationStatus(),
    staleTime: 2 * 60 * 1000,
  });
}
