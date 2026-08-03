import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { organizationApiService } from '@/features/organization/services';
import { useOrganizationStore } from '@/features/organization/store';

export const ORGANIZATION_QUERY_KEY = ['organization', 'current'];

export function useOrganization() {
  const { setCurrentOrganization, setIsLoading } = useOrganizationStore();

  const query = useQuery({
    queryKey: ORGANIZATION_QUERY_KEY,
    queryFn: () => organizationApiService.getOrganization(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });

  useEffect(() => {
    setIsLoading(query.isLoading);
    if (query.data !== undefined) {
      setCurrentOrganization(query.data);
    }
  }, [query.data, query.isLoading, setCurrentOrganization, setIsLoading]);

  return query;
}
