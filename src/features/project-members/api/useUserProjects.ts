import { useQuery } from '@tanstack/react-query';
import { projectMembersApiService } from '@/features/project-members/services';

export function useUserProjects(userId?: string | number) {
  return useQuery({
    queryKey: ['users', String(userId), 'projects'],
    queryFn: () => projectMembersApiService.getUserProjects(userId!),
    enabled: Boolean(userId && userId !== 'undefined'),
    staleTime: 5 * 60 * 1000,
  });
}
