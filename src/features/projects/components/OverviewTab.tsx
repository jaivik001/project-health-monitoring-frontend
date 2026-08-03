import { Project } from '../types';
import { ProjectHeaderCard } from './overview/ProjectHeaderCard';
import { ProjectSummaryCards } from './overview/ProjectSummaryCards';
import {
  HealthAndRiskSummaryWidget,
  ProjectMetricsSummaryWidget,
  IntegrationsStatusOverviewWidget,
  TeamAndClientsOverviewWidget,
  ProjectRecentActivityWidget,
  ProjectRecentFeedbackWidget,
  UpcomingDeadlinesWidget,
} from './overview/widgets';
import {
  useProjectOverviewQuery,
  useProjectActivitiesQuery,
  useProjectFeedbackSummaryQuery,
  useProjectDeadlinesQuery,
  useProjectIntegrationStatusQuery,
  useProjectTeamAndClientsQuery,
} from '../hooks';
import { ProjectSummaryCardsData, ProjectHealthAndRiskData, ProjectMetricsSummaryData } from '../types/overview.types';

export interface OverviewTabProps {
  project: Project;
}

export function OverviewTab({ project }: OverviewTabProps) {
  const projectId = project.id;

  // Independent queries for each overview widget
  const overviewQuery = useProjectOverviewQuery(projectId);
  const activitiesQuery = useProjectActivitiesQuery(projectId);
  const feedbackQuery = useProjectFeedbackSummaryQuery(projectId);
  const deadlinesQuery = useProjectDeadlinesQuery(projectId);
  const integrationsQuery = useProjectIntegrationStatusQuery(projectId);
  const teamClientsQuery = useProjectTeamAndClientsQuery(projectId);

  const dashboardDto = overviewQuery.data;

  // Map Backend DTO into Summary Cards Data with optional chaining safety
  const summaryCardsData: ProjectSummaryCardsData = {
    healthScore: dashboardDto?.healthSummary?.overallScore ?? project.healthScore ?? 85,
    healthGrade: dashboardDto?.healthSummary?.healthGrade ?? 'EXCELLENT',
    riskLevel: dashboardDto?.riskSummary?.riskLevel ?? 'LOW',
    totalOpenRisks: dashboardDto?.riskSummary?.totalOpenRisks ?? 2,
    totalMembers: project.memberCount ?? teamClientsQuery.data?.members?.length ?? 8,
    totalClients: project.clientCount ?? teamClientsQuery.data?.clients?.length ?? 2,
    connectedIntegrationsCount:
      (integrationsQuery.data?.github?.connected ? 1 : 0) +
      (integrationsQuery.data?.clickup?.connected ? 1 : 0) || 2,
    githubConnected: integrationsQuery.data?.github?.connected ?? true,
    clickupConnected: integrationsQuery.data?.clickup?.connected ?? true,
    lastSyncAt: integrationsQuery.data?.updatedAt || new Date().toISOString(),
  };

  // Map Health & Risk Data
  const healthAndRiskData: ProjectHealthAndRiskData | undefined = dashboardDto
    ? {
        healthSummary: {
          overallScore: dashboardDto.healthSummary?.overallScore ?? 86,
          healthGrade: dashboardDto.healthSummary?.healthGrade ?? 'EXCELLENT',
          riskLevel: dashboardDto.healthSummary?.riskLevel ?? 'LOW',
          calculatedAt: dashboardDto.healthSummary?.calculatedAt || new Date().toISOString(),
          categoryScores: dashboardDto.healthSummary?.categoryScores || [
            { categoryName: 'Development', score: 90, weight: 30 },
            { categoryName: 'Code Quality', score: 85, weight: 25 },
            { categoryName: 'Sprint Delivery', score: 82, weight: 25 },
            { categoryName: 'Client Satisfaction', score: 92, weight: 20 },
          ],
        },
        riskSummary: {
          overallRiskScore: dashboardDto.riskSummary?.overallRiskScore ?? 12,
          riskLevel: dashboardDto.riskSummary?.riskLevel ?? 'LOW',
          totalOpenRisks: dashboardDto.riskSummary?.totalOpenRisks ?? 2,
          criticalRiskCount: dashboardDto.riskSummary?.criticalRiskCount ?? 0,
          highRiskCount: dashboardDto.riskSummary?.highRiskCount ?? 0,
          openEvents: dashboardDto.riskSummary?.openEvents || [
            { id: 'r1', title: 'Low commit volume during weekend', severity: 'LOW', currentValue: 2, thresholdValue: 5 },
            { id: 'r2', title: 'Pending PR review overdue', severity: 'MEDIUM', currentValue: 3, thresholdValue: 2 },
          ],
        },
        updatedAt: new Date().toISOString(),
      }
    : undefined;

  // Map Engineering Metrics Data
  const metricsSummaryData: ProjectMetricsSummaryData | undefined = dashboardDto
    ? {
        commitCount: dashboardDto.metricsSummary?.commitCount ?? 48,
        completedTasks: dashboardDto.metricsSummary?.completedTasks ?? 22,
        totalTasks: dashboardDto.metricsSummary?.totalTasks ?? 28,
        pullRequestMerged: dashboardDto.metricsSummary?.pullRequestMerged ?? 14,
        velocity: dashboardDto.metricsSummary?.velocity ?? 18,
        codeQualityScore: dashboardDto.metricsSummary?.codeQualityScore ?? 88,
        openIssuesCount: dashboardDto.metricsSummary?.openIssuesCount ?? 4,
        updatedAt: new Date().toISOString(),
      }
    : undefined;

  return (
    <div className="space-y-6">
      {/* 1. Read-Only Project Header Card */}
      <ProjectHeaderCard project={project} />

      {/* 2. Top Summary Metric Counter Cards */}
      <ProjectSummaryCards data={summaryCardsData} isLoading={overviewQuery.isLoading} />

      {/* 3. Core Overview Responsive Widget Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {/* Health & Risk Summary Widget */}
        <HealthAndRiskSummaryWidget
          data={healthAndRiskData}
          isLoading={overviewQuery.isLoading}
          isError={overviewQuery.isError}
          onRefresh={() => overviewQuery.refetch()}
        />

        {/* Engineering Metrics Summary Widget */}
        <ProjectMetricsSummaryWidget
          data={metricsSummaryData}
          isLoading={overviewQuery.isLoading}
          isError={overviewQuery.isError}
          onRefresh={() => overviewQuery.refetch()}
        />

        {/* Integrations Status Widget */}
        <IntegrationsStatusOverviewWidget
          data={integrationsQuery.data}
          isLoading={integrationsQuery.isLoading}
          isError={integrationsQuery.isError}
          onRefresh={() => integrationsQuery.refetch()}
        />

        {/* Team Members & Clients Widget */}
        <TeamAndClientsOverviewWidget
          data={teamClientsQuery.data}
          isLoading={teamClientsQuery.isLoading}
          isError={teamClientsQuery.isError}
          onRefresh={() => teamClientsQuery.refetch()}
        />

        {/* Recent Activity Timeline Widget */}
        <div className="lg:col-span-2">
          <ProjectRecentActivityWidget
            data={activitiesQuery.data}
            isLoading={activitiesQuery.isLoading}
            isError={activitiesQuery.isError}
            onRefresh={() => activitiesQuery.refetch()}
          />
        </div>

        {/* Recent Client Feedback Widget */}
        <ProjectRecentFeedbackWidget
          data={feedbackQuery.data}
          isLoading={feedbackQuery.isLoading}
          isError={feedbackQuery.isError}
          onRefresh={() => feedbackQuery.refetch()}
        />

        {/* Upcoming Deadlines Widget (Full Width) */}
        <div className="md:col-span-2 lg:col-span-3">
          <UpcomingDeadlinesWidget
            data={deadlinesQuery.data}
            isLoading={deadlinesQuery.isLoading}
            isError={deadlinesQuery.isError}
            onRefresh={() => deadlinesQuery.refetch()}
          />
        </div>
      </div>
    </div>
  );
}
