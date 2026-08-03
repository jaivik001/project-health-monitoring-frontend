import { useQuery } from '@tanstack/react-query';
import { projectMembersApiService } from '@/features/project-members/services';
import { DEFAULT_PROJECT_ROLES } from '@/features/project-members/constants';

export const PROJECT_ROLES_QUERY_KEY = ['project-roles'];

export function useProjectRoles() {
  return useQuery({
    queryKey: PROJECT_ROLES_QUERY_KEY,
    queryFn: async () => {
      const fetchedRoles = await projectMembersApiService.getProjectRoles();
      if (!fetchedRoles || fetchedRoles.length === 0) {
        return DEFAULT_PROJECT_ROLES;
      }
      return fetchedRoles;
    },
    staleTime: 10 * 60 * 1000,
  });
}
