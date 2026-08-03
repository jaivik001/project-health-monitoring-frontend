import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../api/dashboardApi';
import { DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';

export function useProjectRiskSummaryQuery() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.RISK_SUMMARY,
    queryFn: () => dashboardApi.getRiskSummary(),
    staleTime: 2 * 60 * 1000,
  });
}
