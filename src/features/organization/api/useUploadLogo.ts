import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { organizationApiService } from '@/features/organization/services';
import { UploadLogoResponse } from '@/features/organization/types';
import { parseApiError } from '@/shared/utils/apiErrorParser';

export function useUploadLogo() {
  return useMutation<UploadLogoResponse, Error, File>({
    mutationFn: (file) => organizationApiService.uploadOrganizationLogo(file),
    onSuccess: () => {
      toast.success('Logo Uploaded Successfully');
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage || 'Unexpected error occurred while uploading logo image.');
    },
  });
}
