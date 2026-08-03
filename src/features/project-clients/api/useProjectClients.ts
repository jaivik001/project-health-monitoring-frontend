import { useQuery } from '@tanstack/react-query';
import { projectClientsApiService } from '@/features/project-clients/services';
import { ProjectClientQueryParams } from '@/features/project-clients/types';

export const PROJECT_CLIENTS_QUERY_KEY = (projectId: string | number) => [
  'projects',
  String(projectId),
  'clients',
];

export function useProjectClients(
  projectId?: string | number,
  params?: ProjectClientQueryParams
) {
  return useQuery({
    queryKey: [...PROJECT_CLIENTS_QUERY_KEY(projectId || ''), params],
    queryFn: () => projectClientsApiService.getProjectClients(projectId!, params),
    enabled: Boolean(projectId && projectId !== 'undefined'),
    staleTime: 2 * 60 * 1000,
  });
}
