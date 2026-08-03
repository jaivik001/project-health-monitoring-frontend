import { useQuery } from '@tanstack/react-query';
import { projectClientsApiService } from '@/features/project-clients/services';

export const ORGANIZATION_CLIENTS_QUERY_KEY = ['organization', 'clients'];

export function useOrganizationClients() {
  return useQuery({
    queryKey: ORGANIZATION_CLIENTS_QUERY_KEY,
    queryFn: () => projectClientsApiService.getOrganizationClients(),
    staleTime: 5 * 60 * 1000,
  });
}
