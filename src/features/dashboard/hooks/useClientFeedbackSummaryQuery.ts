import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../api/dashboardApi';
import { DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';

export function useClientFeedbackSummaryQuery() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.CLIENT_FEEDBACK,
    queryFn: () => dashboardApi.getClientFeedbackSummary(),
    staleTime: 2 * 60 * 1000,
  });
}
