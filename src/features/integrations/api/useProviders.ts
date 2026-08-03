import { useQuery } from '@tanstack/react-query';
import { integrationsApiService } from '@/features/integrations/services';

export const INTEGRATION_PROVIDERS_QUERY_KEY = ['integration-providers'];

export function useProviders() {
  return useQuery({
    queryKey: INTEGRATION_PROVIDERS_QUERY_KEY,
    queryFn: () => integrationsApiService.getProviders(),
    staleTime: 10 * 60 * 1000,
  });
}
