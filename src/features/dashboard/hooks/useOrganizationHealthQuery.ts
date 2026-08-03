import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../api/dashboardApi';
import { DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';

export function useOrganizationHealthQuery() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.ORGANIZATION_HEALTH,
    queryFn: () => dashboardApi.getOrganizationHealth(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}
