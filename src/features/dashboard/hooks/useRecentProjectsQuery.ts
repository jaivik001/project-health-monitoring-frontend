import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../api/dashboardApi';
import { DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';

export function useRecentProjectsQuery() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.RECENT_PROJECTS,
    queryFn: () => dashboardApi.getRecentProjects(),
    staleTime: 2 * 60 * 1000,
  });
}
