import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { projectApiService } from '@/features/projects/services';
import { CreateProjectPayload, Project } from '@/features/projects/types';
import { PROJECTS_QUERY_KEY } from './useProjects';
import { ROUTES } from '@/shared/constants/routes.constants';
import { parseApiError } from '@/shared/utils/apiErrorParser';
import { useOrganizationStore } from '@/features/organization/store';
import { useOrganizationStore as useSharedOrganizationStore } from '@/shared/stores/organizationStore';
import { organizationApiService } from '@/features/organization/services';

export function useCreateProject() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { currentOrganization } = useOrganizationStore();

  return useMutation<Project, Error, CreateProjectPayload>({
    mutationFn: async (payload) => {
      let rawOrgId =
        payload.organizationId ||
        currentOrganization?.id ||
        useSharedOrganizationStore.getState().selectedOrganizationId;

      if (!rawOrgId) {
        const fetchedOrg = await organizationApiService.getOrganization();
        if (fetchedOrg?.id) {
          rawOrgId = fetchedOrg.id;
          useOrganizationStore.getState().setCurrentOrganization(fetchedOrg);
        }
      }

      if (!rawOrgId) {
        throw new Error('Organization ID is missing. Please complete Organization Setup first.');
      }

      const organizationId = typeof rawOrgId === 'number' ? rawOrgId : parseInt(String(rawOrgId), 10);

      if (isNaN(organizationId)) {
        throw new Error('Invalid Organization ID.');
      }

      return projectApiService.createProject({
        ...payload,
        organizationId,
      });
    },
    onSuccess: (data) => {
      toast.success('Project Created Successfully');
      queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      navigate(ROUTES.PROTECTED.PROJECT_DETAILS(data.id));
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while creating project.');
    },
  });
}
