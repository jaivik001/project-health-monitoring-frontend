import { useState } from 'react';
import { PageContainer } from '@/shared/components/layout/PageContainer';
import { ProjectHeader } from '@/features/projects/components/ProjectHeader';
import { WorkspaceTabs } from '@/features/projects/components/WorkspaceTabs';
import { OverviewTab } from '@/features/projects/components/OverviewTab';
import { TabPlaceholder } from '@/features/projects/components/TabPlaceholder';
import { useProjectWorkspace } from '@/features/projects/hooks';
import { PageLoader } from '@/shared/components/feedback/PageLoader';
import { EmptyState } from '@/shared/components/feedback/EmptyState';
import { FolderKanban } from 'lucide-react';
import { WORKSPACE_TABS, WorkspaceTabConfig } from '@/features/projects/constants';
import { ProjectMembersPage } from '@/features/project-members';
import { ProjectClientsPage } from '@/features/project-clients';
import { IntegrationsPage, GithubIntegrationPage } from '@/features/integrations';
import { ClickUpProviderView } from '@/features/integrations/providers/clickup';
import { ProjectHealthPage } from '@/features/health';
import { ProjectRiskPage } from '@/features/risks';
import { ProjectFeedbackPage } from '@/features/feedback';
import { SettingsPage } from '@/features/settings';

export function ProjectWorkspacePage() {
  const {
    project,
    isLoading,
    activeTab,
    handleTabChange,
    handleArchive,
  } = useProjectWorkspace();

  const [activeProviderView, setActiveProviderView] = useState<string | null>(null);

  if (isLoading) {
    return <PageLoader message="Loading project workspace..." />;
  }

  if (!project) {
    return (
      <PageContainer maxWidth="lg">
        <EmptyState
          icon={<FolderKanban className="h-10 w-10 text-gray-400" />}
          title="Project Not Found"
          description="The requested project workspace could not be found or has been removed."
        />
      </PageContainer>
    );
  }

  const currentTabConfig = WORKSPACE_TABS.find((t: WorkspaceTabConfig) => t.id === activeTab);

  return (
    <PageContainer maxWidth="full" className="space-y-6">
      {/* Workspace Header */}
      <ProjectHeader project={project} onArchive={handleArchive} />

      {/* Workspace Tabs Navigation */}
      <WorkspaceTabs activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Workspace Active Tab View */}
      <div className="pt-2">
        {activeTab === 'overview' ? (
          <OverviewTab project={project} />
        ) : activeTab === 'members' ? (
          <ProjectMembersPage projectId={project.id} />
        ) : activeTab === 'clients' ? (
          <ProjectClientsPage projectId={project.id} />
        ) : activeTab === 'integrations' ? (
          activeProviderView === 'github' ? (
            <GithubIntegrationPage
              projectId={project.id}
              onBack={() => setActiveProviderView(null)}
            />
          ) : activeProviderView === 'clickup' ? (
            <ClickUpProviderView
              projectId={project.id}
              onBack={() => setActiveProviderView(null)}
            />
          ) : (
            <IntegrationsPage
              onNavigateToProvider={(slug) => setActiveProviderView(slug)}
            />
          )
        ) : activeTab === 'health' ? (
          <ProjectHealthPage projectId={project.id} />
        ) : activeTab === 'risks' ? (
          <ProjectRiskPage projectId={project.id} />
        ) : activeTab === 'feedback' ? (
          <ProjectFeedbackPage projectId={project.id} />
        ) : activeTab === 'settings' ? (
          <SettingsPage organizationId={project.organizationId} />
        ) : (
          <TabPlaceholder
            tabName={currentTabConfig?.label || activeTab}
            description={`The ${currentTabConfig?.label || activeTab} workspace tab module is currently scheduled for upcoming implementation.`}
          />
        )}
      </div>
    </PageContainer>
  );
}
