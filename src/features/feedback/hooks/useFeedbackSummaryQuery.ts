import { useQuery } from '@tanstack/react-query';
import { feedbackApi } from '../api/feedbackApi';
import { FEEDBACK_QUERY_KEYS } from '../constants/feedback.constants';

export function useFeedbackSummaryQuery(projectId: string | number) {
  return useQuery({
    queryKey: FEEDBACK_QUERY_KEYS.SUMMARY(projectId),
    queryFn: () => feedbackApi.getFeedbackSummary(projectId),
    enabled: Boolean(projectId),
    staleTime: 2 * 60 * 1000,
  });
}
