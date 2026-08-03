import { useQuery } from '@tanstack/react-query';
import { projectApiService } from '@/features/projects/services';
import { ProjectQueryParams } from '@/features/projects/types';

export const PROJECTS_QUERY_KEY = ['projects'];

export function useProjects(params?: ProjectQueryParams) {
  return useQuery({
    queryKey: [...PROJECTS_QUERY_KEY, params],
    queryFn: () => projectApiService.getProjects(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}
