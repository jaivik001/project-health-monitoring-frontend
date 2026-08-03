import { useQuery } from '@tanstack/react-query';
import { integrationsApiService } from '@/features/integrations/services';

export const PROJECT_REPOSITORIES_QUERY_KEY = (projectId: string | number) => [
  'projects',
  String(projectId),
  'resources',
];

export function useProjectRepositories(projectId?: string | number) {
  return useQuery({
    queryKey: PROJECT_REPOSITORIES_QUERY_KEY(projectId || ''),
    queryFn: () => integrationsApiService.getRepositories(projectId!),
    enabled: Boolean(projectId && projectId !== 'undefined'),
    staleTime: 2 * 60 * 1000,
  });
}
