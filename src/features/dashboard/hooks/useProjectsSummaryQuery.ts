import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../api/dashboardApi';
import { DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';

export function useProjectsSummaryQuery() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.PROJECTS_SUMMARY,
    queryFn: () => dashboardApi.getProjectsSummary(),
    staleTime: 2 * 60 * 1000,
  });
}
