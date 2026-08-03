import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PageContainer } from '@/shared/components/layout/PageContainer';
import { FeedbackItem } from '../types/feedback.types';
import { FeedbackDetailsDrawer } from '../components/FeedbackDetailsDrawer';
import {
  FeedbackSummaryWidget,
  FeedbackListWidget,
  FeedbackChartsWidget,
} from '../widgets';
import {
  useProjectFeedbackQuery,
  useFeedbackSummaryQuery,
} from '../hooks';

export interface ProjectFeedbackPageProps {
  projectId?: string | number;
}

export function ProjectFeedbackPage({ projectId: propProjectId }: ProjectFeedbackPageProps) {
  const { id: paramId } = useParams();
  const projectId = propProjectId || paramId || '1';

  // Drawer state for viewing feedback details
  const [selectedFeedback, setSelectedFeedback] = useState<FeedbackItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Independent TanStack Query hooks for feedback widgets
  const feedbackListQuery = useProjectFeedbackQuery(projectId);
  const summaryQuery = useFeedbackSummaryQuery(projectId);

  const feedbacks = feedbackListQuery.data || [];
  const summary = summaryQuery.data;

  const handleViewDetails = (feedback: FeedbackItem) => {
    setSelectedFeedback(feedback);
    setIsDrawerOpen(true);
  };

  return (
    <PageContainer>
      <div className="space-y-6">
        {/* 1. Top Summary Cards */}
        <FeedbackSummaryWidget summary={summary} isLoading={summaryQuery.isLoading} />

        {/* 2. Recharts Analytics Charts (Full Width) */}
        <FeedbackChartsWidget
          feedbacks={feedbacks}
          summary={summary}
          isLoading={feedbackListQuery.isLoading || summaryQuery.isLoading}
          isError={feedbackListQuery.isError || summaryQuery.isError}
          onRefresh={() => {
            feedbackListQuery.refetch();
            summaryQuery.refetch();
          }}
          updatedAt={summary?.latestFeedbackDate}
        />

        {/* 3. Feedback Submissions Table */}
        <FeedbackListWidget
          feedbacks={feedbacks}
          isLoading={feedbackListQuery.isLoading}
          isError={feedbackListQuery.isError}
          onRefresh={() => feedbackListQuery.refetch()}
          onViewDetails={handleViewDetails}
        />

        {/* 4. Slide-Over Feedback Details Drawer */}
        <FeedbackDetailsDrawer
          feedback={selectedFeedback}
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
        />
      </div>
    </PageContainer>
  );
}
