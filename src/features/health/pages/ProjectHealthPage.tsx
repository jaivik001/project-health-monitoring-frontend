import { useParams } from 'react-router-dom';
import { PageContainer } from '@/shared/components/layout/PageContainer';
import {
  HealthHeaderWidget,
  HealthSummaryWidget,
  CategoryBreakdownWidget,
  HealthChartsWidget,
  HealthHistoryWidget,
  TopContributorsWidget,
  LatestSnapshotWidget,
} from '../widgets';
import {
  useLatestHealthQuery,
  useHealthHistoryQuery,
  useTopContributorsQuery,
  useSnapshotMetadataQuery,
  useGenerateHealthMutation,
} from '../hooks';

export interface ProjectHealthPageProps {
  projectId?: string | number;
}

export function ProjectHealthPage({ projectId: propProjectId }: ProjectHealthPageProps) {
  const { id: paramId } = useParams();
  const projectId = propProjectId || paramId || '1';

  // Independent TanStack Query hooks for each health widget
  const latestQuery = useLatestHealthQuery(projectId);
  const historyQuery = useHealthHistoryQuery(projectId);
  const contributorsQuery = useTopContributorsQuery(projectId);
  const metadataQuery = useSnapshotMetadataQuery(projectId);

  // Mutation for generating a new snapshot
  const generateMutation = useGenerateHealthMutation(projectId);

  const snapshot = latestQuery.data;
  const snapshotsHistory = historyQuery.data?.snapshots || [];
  const categoryScores = snapshot?.categoryScores || [];

  return (
    <PageContainer>
      <div className="space-y-6">
        {/* 1. Header Widget */}
        <HealthHeaderWidget
          snapshot={snapshot}
          isGenerating={generateMutation.isPending}
          onGenerateSnapshot={() => generateMutation.mutate()}
        />

        {/* 2. Top Summary Metric Cards */}
        <HealthSummaryWidget snapshot={snapshot} isLoading={latestQuery.isLoading} />

        {/* 3. Recharts Analytics Charts (Full Width) */}
        <HealthChartsWidget
          snapshots={snapshotsHistory}
          categories={categoryScores}
          isLoading={historyQuery.isLoading || latestQuery.isLoading}
          isError={historyQuery.isError || latestQuery.isError}
          onRefresh={() => {
            latestQuery.refetch();
            historyQuery.refetch();
          }}
          updatedAt={snapshot?.calculatedAt}
        />

        {/* 4. Category Score Breakdown & Top Impact Contributors (2-col Desktop Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <CategoryBreakdownWidget
            categories={categoryScores}
            isLoading={latestQuery.isLoading}
            isError={latestQuery.isError}
            onRefresh={() => latestQuery.refetch()}
            updatedAt={snapshot?.calculatedAt}
          />

          <TopContributorsWidget
            data={contributorsQuery.data}
            isLoading={contributorsQuery.isLoading}
            isError={contributorsQuery.isError}
            onRefresh={() => contributorsQuery.refetch()}
          />
        </div>

        {/* 5. Historical Health Snapshots Table */}
        <HealthHistoryWidget
          snapshots={snapshotsHistory}
          isLoading={historyQuery.isLoading}
          isError={historyQuery.isError}
          onRefresh={() => historyQuery.refetch()}
          updatedAt={historyQuery.data?.updatedAt}
        />

        {/* 6. Execution Metadata */}
        <LatestSnapshotWidget
          metadata={metadataQuery.data}
          isLoading={metadataQuery.isLoading}
          isError={metadataQuery.isError}
          onRefresh={() => metadataQuery.refetch()}
        />
      </div>
    </PageContainer>
  );
}
