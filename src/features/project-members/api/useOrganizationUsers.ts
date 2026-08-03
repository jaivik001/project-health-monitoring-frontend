import { useQuery } from '@tanstack/react-query';
import { projectMembersApiService } from '@/features/project-members/services';

export const ORGANIZATION_USERS_QUERY_KEY = ['organization', 'users'];

export function useOrganizationUsers() {
  return useQuery({
    queryKey: ORGANIZATION_USERS_QUERY_KEY,
    queryFn: () => projectMembersApiService.getOrganizationUsers(),
    staleTime: 5 * 60 * 1000,
  });
}
