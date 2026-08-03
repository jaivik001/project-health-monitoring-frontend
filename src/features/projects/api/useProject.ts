import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { projectApiService } from '@/features/projects/services';
import { useProjectStore } from '@/features/projects/store';

export const PROJECT_DETAILS_QUERY_KEY = (id: string | number) => ['projects', String(id)];

export function useProject(id?: string | number) {
  const setSelectedProject = useProjectStore((state) => state.setSelectedProject);

  const query = useQuery({
    queryKey: PROJECT_DETAILS_QUERY_KEY(id || ''),
    queryFn: () => projectApiService.getProject(id!),
    enabled: Boolean(id && id !== 'undefined'),
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (query.data) {
      setSelectedProject(query.data);
    }
  }, [query.data, setSelectedProject]);

  return query;
}
