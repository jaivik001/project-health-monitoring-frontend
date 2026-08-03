import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, FolderKanban } from 'lucide-react';
import { PageContainer } from '@/shared/components/layout/PageContainer';
import { PageHeader } from '@/shared/components/layout/PageHeader';
import { ProjectForm } from '@/features/projects/components/ProjectForm';
import { useProject, useUpdateProject } from '@/features/projects/api';
import { PageLoader } from '@/shared/components/feedback/PageLoader';
import { EmptyState } from '@/shared/components/feedback/EmptyState';
import { ROUTES } from '@/shared/constants/routes.constants';

export function EditProjectPage() {
  const { id } = useParams<{ id: string }>();
  const { data: project, isLoading } = useProject(id);
  const { mutate: updateProject, isPending: isUpdating } = useUpdateProject();

  if (isLoading) {
    return <PageLoader message="Loading project configuration details..." />;
  }

  if (!project) {
    return (
      <PageContainer maxWidth="lg">
        <EmptyState
          icon={<FolderKanban className="h-10 w-10 text-gray-400" />}
          title="Project Not Found"
          description="The requested project workspace could not be found or has been deleted."
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer maxWidth="lg" className="space-y-6">
      {/* Back Link */}
      <Link
        to={ROUTES.PROTECTED.PROJECT_DETAILS(project.id)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400 transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Project Workspace
      </Link>

      <PageHeader
        title={`Edit ${project.name}`}
        description="Update project parameters, status, priority, delivery timeline, or health weighting factors."
      />

      <ProjectForm
        initialData={project}
        onSubmit={(payload) =>
          updateProject({
            id: project.id,
            ...payload,
          })
        }
        isLoading={isUpdating}
        submitButtonText="Save Changes"
      />
    </PageContainer>
  );
}
