import { useQuery } from '@tanstack/react-query';
import { projectClientsApiService } from '@/features/project-clients/services';

export function useClientProjects(userId?: string | number) {
  return useQuery({
    queryKey: ['users', String(userId), 'client-projects'],
    queryFn: () => projectClientsApiService.getClientProjects(userId!),
    enabled: Boolean(userId && userId !== 'undefined'),
    staleTime: 5 * 60 * 1000,
  });
}
