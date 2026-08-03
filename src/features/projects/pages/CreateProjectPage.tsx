import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageContainer } from '@/shared/components/layout/PageContainer';
import { PageHeader } from '@/shared/components/layout/PageHeader';
import { ProjectForm } from '@/features/projects/components/ProjectForm';
import { useCreateProject } from '@/features/projects/api';
import { useOrganization } from '@/features/organization/api';
import { ROUTES } from '@/shared/constants/routes.constants';

export function CreateProjectPage() {
  useOrganization(); // Prime active organization state
  const { mutate: createProject, isPending } = useCreateProject();

  return (
    <PageContainer maxWidth="lg" className="space-y-6">
      {/* Back Link */}
      <Link
        to={ROUTES.PROTECTED.PROJECTS}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400 transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Projects List
      </Link>

      <PageHeader
        title="Create New Project"
        description="Set up a new enterprise project workspace with metadata, priority, status, and health weight."
      />

      <ProjectForm
        onSubmit={(payload) => createProject(payload)}
        isLoading={isPending}
        submitButtonText="Create Project & Open Workspace"
      />
    </PageContainer>
  );
}
