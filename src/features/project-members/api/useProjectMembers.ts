import { useQuery } from '@tanstack/react-query';
import { projectMembersApiService } from '@/features/project-members/services';
import { ProjectMemberQueryParams } from '@/features/project-members/types';

export const PROJECT_MEMBERS_QUERY_KEY = (projectId: string | number) => [
  'projects',
  String(projectId),
  'members',
];

export function useProjectMembers(
  projectId?: string | number,
  params?: ProjectMemberQueryParams
) {
  return useQuery({
    queryKey: [...PROJECT_MEMBERS_QUERY_KEY(projectId || ''), params],
    queryFn: () => projectMembersApiService.getProjectMembers(projectId!, params),
    enabled: Boolean(projectId && projectId !== 'undefined'),
    staleTime: 2 * 60 * 1000,
  });
}
