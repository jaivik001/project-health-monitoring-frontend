import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { organizationApiService } from '@/features/organization/services';
import { CreateOrganizationPayload, Organization } from '@/features/organization/types';
import { useOrganizationStore } from '@/features/organization/store';
import { ORGANIZATION_QUERY_KEY } from '@/features/organization/api/useOrganization';
import { ROUTES } from '@/shared/constants/routes.constants';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useCreateOrganization() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { setCurrentOrganization } = useOrganizationStore();

  return useMutation<Organization, Error, CreateOrganizationPayload>({
    mutationFn: (payload) => organizationApiService.createOrganization(payload),
    onSuccess: (data) => {
      toast.success('Organization Created Successfully');
      setCurrentOrganization(data);
      queryClient.setQueryData(ORGANIZATION_QUERY_KEY, data);
      queryClient.invalidateQueries({ queryKey: ORGANIZATION_QUERY_KEY });

      // Flow redirect: Redirect to Create Project page after onboarding setup
      navigate(ROUTES.PROTECTED.PROJECTS, { replace: true });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while creating organization.');
    },
  });
}
