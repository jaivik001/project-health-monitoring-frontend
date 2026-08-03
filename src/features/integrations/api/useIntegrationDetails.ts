import { useQuery } from '@tanstack/react-query';
import { integrationsApiService } from '@/features/integrations/services';

export function useIntegrationDetails(integrationId?: string | number) {
  return useQuery({
    queryKey: ['integrations', String(integrationId)],
    queryFn: () => integrationsApiService.getIntegration(integrationId!),
    enabled: Boolean(integrationId && integrationId !== 'undefined'),
    staleTime: 2 * 60 * 1000,
  });
}
