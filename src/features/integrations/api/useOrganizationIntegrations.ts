import { useQuery } from '@tanstack/react-query';
import { integrationsApiService } from '@/features/integrations/services';

export const ORGANIZATION_INTEGRATIONS_QUERY_KEY = (orgId: string | number) => [
  'organization',
  String(orgId),
  'integrations',
];

export function useOrganizationIntegrations(organizationId?: string | number) {
  return useQuery({
    queryKey: ORGANIZATION_INTEGRATIONS_QUERY_KEY(organizationId || ''),
    queryFn: () => integrationsApiService.getOrganizationIntegrations(organizationId!),
    enabled: Boolean(organizationId && organizationId !== 'undefined'),
    staleTime: 2 * 60 * 1000,
  });
}
