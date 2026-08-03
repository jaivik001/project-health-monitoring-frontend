import { useQuery } from '@tanstack/react-query';
import { projectOverviewApiService } from '../services/projectOverviewApiService';
import { PROJECT_OVERVIEW_QUERY_KEYS } from '../constants/overview.constants';

export function useProjectIntegrationStatusQuery(projectId: string | number) {
  return useQuery({
    queryKey: PROJECT_OVERVIEW_QUERY_KEYS.INTEGRATIONS(projectId),
    queryFn: () => projectOverviewApiService.getProjectIntegrationStatus(projectId),
    enabled: Boolean(projectId),
    staleTime: 2 * 60 * 1000,
  });
}
