import { PageContainer } from '@/shared/components/layout/PageContainer';
import { PageHeader } from '@/shared/components/layout/PageHeader';
import { PageSection } from '@/shared/components/layout/PageSection';
import { OrganizationCard } from '@/features/organization/components/OrganizationCard';
import { OrganizationForm } from '@/features/organization/components/OrganizationForm';
import { useOrganizationStore } from '@/features/organization/store';
import { useUpdateOrganization, useOrganization } from '@/features/organization/api';
import { PageLoader } from '@/shared/components/feedback/PageLoader';
import { EmptyState } from '@/shared/components/feedback/EmptyState';
import { Building2 } from 'lucide-react';
import toast from 'react-hot-toast';

export function OrganizationProfilePage() {
  const { isLoading: queryLoading } = useOrganization();
  const { currentOrganization, isLoading: storeLoading } = useOrganizationStore();
  const { mutate: updateOrganization, isPending: isUpdating } = useUpdateOrganization();

  const isLoading = queryLoading || storeLoading;

  if (isLoading) {
    return <PageLoader message="Loading organization workspace details..." />;
  }

  if (!currentOrganization) {
    return (
      <PageContainer maxWidth="lg">
        <EmptyState
          icon={<Building2 className="h-10 w-10 text-gray-400" />}
          title="No Organization Found"
          description="You do not have an active organization configured yet. Please complete the workspace setup."
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer maxWidth="lg" className="space-y-8">
      <PageHeader
        title="Organization Settings"
        description="Manage your enterprise company profile, regional standards, logo, and contact details."
      />

      {/* Active Organization Card Summary */}
      <PageSection title="Organization Overview">
        <OrganizationCard organization={currentOrganization} />
      </PageSection>

      {/* Edit Organization Details */}
      <PageSection title="Edit Organization Details">
        <OrganizationForm
          initialData={currentOrganization}
          onSubmit={(payload) => {
            const orgId = currentOrganization.id;
            if (!orgId || orgId === 'undefined') {
              toast.error('Unable to update organization: Missing Organization ID');
              return;
            }
            updateOrganization({
              id: orgId,
              ...payload,
            });
          }}
          isLoading={isUpdating}
          submitButtonText="Save Changes"
        />
      </PageSection>
    </PageContainer>
  );
}
