import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { settingsApi } from '../api/settingsApi';
import { SETTINGS_QUERY_KEYS } from '../constants/settings.constants';
import { OrganizationSettingsFormData } from '../validation/settings.validation';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useUpdateOrganizationSettingsMutation(organizationId: string | number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: OrganizationSettingsFormData) =>
      settingsApi.updateOrganizationSettings(organizationId, payload),
    onSuccess: () => {
      toast.success('Organization settings updated successfully');
      queryClient.invalidateQueries({ queryKey: SETTINGS_QUERY_KEYS.ALL(organizationId) });
    },
    onError: (error) => {
      toast.error(parseApiError(error));
    },
  });
}
