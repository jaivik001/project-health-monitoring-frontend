import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../api/dashboardApi';
import { DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';

export function useRecentActivitiesQuery() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.RECENT_ACTIVITIES,
    queryFn: () => dashboardApi.getRecentActivities(),
    staleTime: 2 * 60 * 1000,
  });
}
