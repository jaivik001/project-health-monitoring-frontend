import { useQuery } from '@tanstack/react-query';
import { clickupApiService } from '@/features/integrations/providers/clickup/services';

export function useClickUpLists(
  folderId?: string | number | null,
  spaceId?: string | number | null
) {
  return useQuery({
    queryKey: ['clickup', 'lists', { folderId, spaceId }],
    queryFn: () => clickupApiService.getLists(folderId || undefined, spaceId || undefined),
    enabled: Boolean(folderId || spaceId),
    staleTime: 5 * 60 * 1000,
  });
}
