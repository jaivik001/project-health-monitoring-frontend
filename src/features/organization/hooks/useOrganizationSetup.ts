import { useState } from 'react';
import { useCreateOrganization } from '@/features/organization/api';
import { useOrganizationStore } from '@/features/organization/store';
import { CreateOrganizationPayload } from '@/features/organization/types';

export function useOrganizationSetup() {
  const [step, setStep] = useState<number>(1);
  const { mutate: createOrganization, isPending: isCreating } = useCreateOrganization();
  const { currentOrganization, isLoading } = useOrganizationStore();

  const handleSetupSubmit = (payload: CreateOrganizationPayload) => {
    createOrganization(payload);
  };

  return {
    step,
    setStep,
    currentOrganization,
    isLoading,
    isCreating,
    handleSetupSubmit,
  };
}
