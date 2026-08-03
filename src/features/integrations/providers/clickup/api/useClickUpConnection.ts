import { useQuery } from '@tanstack/react-query';
import { integrationsApiService } from '@/features/integrations/services';

export function useClickUpConnection(orgId?: string | number) {
  return useQuery({
    queryKey: ['organization', String(orgId), 'integrations', 'clickup'],
    queryFn: async () => {
      const list = await integrationsApiService.getOrganizationIntegrations(orgId!);
      return (
        list.find(
          (i: any) =>
            i.providerSlug === 'clickup' ||
            i.providerId === 2 ||
            i.provider?.slug === 'clickup' ||
            i.provider?.id === 2
        ) || null
      );
    },
    enabled: Boolean(orgId && orgId !== 'undefined'),
    staleTime: 2 * 60 * 1000,
  });
}
