import { Building2, Sparkles } from 'lucide-react';
import { SetupProgress } from '@/features/organization/components/SetupProgress';
import { OrganizationForm } from '@/features/organization/components/OrganizationForm';
import { useCreateOrganization } from '@/features/organization/api';

export function OrganizationSetupPage() {
  const { mutate: createOrganization, isPending } = useCreateOrganization();

  return (
    <div className="min-h-screen bg-gray-50/60 dark:bg-gray-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Onboarding Welcome Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300">
            <Sparkles className="h-3.5 w-3.5 text-brand-500 animate-pulse" />
            <span>Step 1 of 2: Workspace Onboarding</span>
          </div>

          <div className="flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-xl shadow-brand-500/30">
              <Building2 className="h-8 w-8" />
            </div>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Set up your Organization Workspace
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Configure your enterprise company details and regional standards to begin tracking project health scorecards.
          </p>
        </div>

        {/* Step Progress Bar */}
        <div className="max-w-2xl mx-auto">
          <SetupProgress currentStep={1} />
        </div>

        {/* Main Organization Setup Form */}
        <OrganizationForm
          onSubmit={(payload) => createOrganization(payload)}
          isLoading={isPending}
          submitButtonText="Create Organization & Continue"
        />
      </div>
    </div>
  );
}
