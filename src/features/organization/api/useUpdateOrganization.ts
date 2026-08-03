import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { organizationApiService } from '@/features/organization/services';
import { Organization, UpdateOrganizationPayload } from '@/features/organization/types';
import { useOrganizationStore } from '@/features/organization/store';
import { ORGANIZATION_QUERY_KEY } from '@/features/organization/api/useOrganization';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useUpdateOrganization() {
  const queryClient = useQueryClient();
  const { setCurrentOrganization } = useOrganizationStore();

  return useMutation<Organization, Error, UpdateOrganizationPayload>({
    mutationFn: ({ id, ...payload }) => organizationApiService.updateOrganization(id, payload),
    onSuccess: (data) => {
      toast.success('Organization Updated Successfully');
      setCurrentOrganization(data);
      queryClient.setQueryData(ORGANIZATION_QUERY_KEY, data);
      queryClient.invalidateQueries({ queryKey: ORGANIZATION_QUERY_KEY });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while updating organization.');
    },
  });
}
