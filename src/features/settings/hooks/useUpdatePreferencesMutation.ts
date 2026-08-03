import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { settingsApi } from '../api/settingsApi';
import { SETTINGS_QUERY_KEYS } from '../constants/settings.constants';
import { UserPreferences } from '../types/settings.types';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useUpdatePreferencesMutation(organizationId: string | number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Partial<UserPreferences>) => settingsApi.updatePreferences(payload),
    onSuccess: () => {
      toast.success('User preferences saved');
      queryClient.invalidateQueries({ queryKey: SETTINGS_QUERY_KEYS.ALL(organizationId) });
    },
    onError: (error) => {
      toast.error(parseApiError(error));
    },
  });
}
