import { useQuery } from '@tanstack/react-query';
import { clickupApiService } from '@/features/integrations/providers/clickup/services';

export function useClickUpFolders(spaceId?: string | number | null) {
  return useQuery({
    queryKey: ['clickup', 'spaces', String(spaceId), 'folders'],
    queryFn: () => clickupApiService.getFolders(spaceId!),
    enabled: Boolean(spaceId),
    staleTime: 5 * 60 * 1000,
  });
}
