import { useParams } from 'react-router-dom';
import { ShieldX } from 'lucide-react';
import { PageContainer } from '@/shared/components/layout/PageContainer';
import { useAuthStore } from '@/shared/stores/authStore';
import {
  RiskHeaderWidget,
  RiskSummaryWidget,
  RiskListWidget,
  RiskTimelineWidget,
  RiskHistoryWidget,
  RiskChartsWidget,
  TopRiskContributorsWidget,
} from '../widgets';
import {
  useLatestRiskQuery,
  useRiskHistoryQuery,
  useRiskEventsQuery,
  useTopRiskContributorsQuery,
  useGenerateRiskMutation,
} from '../hooks';

export interface ProjectRiskPageProps {
  projectId?: string | number;
}

export function ProjectRiskPage({ projectId: propProjectId }: ProjectRiskPageProps) {
  const { id: paramId } = useParams();
  const projectId = propProjectId || paramId || '1';
  const { user } = useAuthStore();

  const userRole = user?.role || 'DEVELOPER';
  const isClientRole = userRole === 'CLIENT';
  const canGenerate = userRole === 'SUPER_ADMIN' || userRole === 'OWNER' || userRole === 'ADMIN' || userRole === 'MANAGER';

  // Independent TanStack Query hooks for each risk widget
  const latestQuery = useLatestRiskQuery(projectId);
  const historyQuery = useRiskHistoryQuery(projectId);
  const eventsQuery = useRiskEventsQuery(projectId);
  const contributorsQuery = useTopRiskContributorsQuery(projectId);

  // Mutation for generating a new risk snapshot
  const generateMutation = useGenerateRiskMutation(projectId);

  const snapshot = latestQuery.data;
  const snapshotsHistory = historyQuery.data?.snapshots || [];
  const riskEvents = eventsQuery.data || snapshot?.riskEvents || [];

  // CLIENT ROLE ACCESS PROTECTION
  if (isClientRole) {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center phm-card bg-amber-50/40 dark:bg-amber-950/20 border-amber-200/60 dark:border-amber-900/40">
          <div className="p-4 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 mb-3">
            <ShieldX className="h-10 w-10" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Access Restricted</h3>
          <p className="text-xs text-gray-600 dark:text-gray-400 max-w-md mt-1 leading-relaxed">
            Project Risk analytics & internal vulnerability reports are restricted to engineering team members. Please contact your Project Manager if you require risk assessments.
          </p>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="space-y-6">
        {/* 1. Header Widget */}
        <RiskHeaderWidget
          snapshot={snapshot}
          isGenerating={generateMutation.isPending}
          onGenerateSnapshot={() => generateMutation.mutate()}
          canGenerate={canGenerate}
        />

        {/* 2. Top Summary Metric Cards */}
        <RiskSummaryWidget snapshot={snapshot} isLoading={latestQuery.isLoading} />

        {/* 3. Recharts Analytics Charts (Full Width) */}
        <RiskChartsWidget
          snapshot={snapshot}
          snapshots={snapshotsHistory}
          isLoading={latestQuery.isLoading || historyQuery.isLoading}
          isError={latestQuery.isError || historyQuery.isError}
          onRefresh={() => {
            latestQuery.refetch();
            historyQuery.refetch();
          }}
          updatedAt={snapshot?.calculatedAt}
        />

        {/* 4. Active Risk Events Table (Filterable & Searchable) */}
        <RiskListWidget
          events={riskEvents}
          isLoading={eventsQuery.isLoading}
          isError={eventsQuery.isError}
          onRefresh={() => eventsQuery.refetch()}
          updatedAt={snapshot?.calculatedAt}
        />

        {/* 5. Risk Timeline Audit Log & Top Impact Contributors (2-col Desktop Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <RiskTimelineWidget
            events={riskEvents}
            isLoading={eventsQuery.isLoading}
            isError={eventsQuery.isError}
            onRefresh={() => eventsQuery.refetch()}
            updatedAt={snapshot?.calculatedAt}
          />

          <TopRiskContributorsWidget
            data={contributorsQuery.data}
            isLoading={contributorsQuery.isLoading}
            isError={contributorsQuery.isError}
            onRefresh={() => contributorsQuery.refetch()}
          />
        </div>

        {/* 6. Historical Risk Snapshots Table */}
        <RiskHistoryWidget
          snapshots={snapshotsHistory}
          isLoading={historyQuery.isLoading}
          isError={historyQuery.isError}
          onRefresh={() => historyQuery.refetch()}
          updatedAt={historyQuery.data?.updatedAt}
        />
      </div>
    </PageContainer>
  );
}
