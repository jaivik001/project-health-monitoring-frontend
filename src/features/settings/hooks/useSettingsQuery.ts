import { useQuery } from '@tanstack/react-query';
import { settingsApi } from '../api/settingsApi';
import { SETTINGS_QUERY_KEYS } from '../constants/settings.constants';

export function useSettingsQuery(organizationId: string | number) {
  return useQuery({
    queryKey: SETTINGS_QUERY_KEYS.ALL(organizationId),
    queryFn: () => settingsApi.getSettings(organizationId),
    enabled: Boolean(organizationId),
    staleTime: 5 * 60 * 1000,
  });
}
