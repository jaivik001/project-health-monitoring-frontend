import { useQuery } from '@tanstack/react-query';
import { feedbackApi } from '../api/feedbackApi';
import { FEEDBACK_QUERY_KEYS } from '../constants/feedback.constants';

export function useLatestFeedbackQuery(projectId: string | number) {
  return useQuery({
    queryKey: FEEDBACK_QUERY_KEYS.LATEST(projectId),
    queryFn: () => feedbackApi.getLatestFeedback(projectId),
    enabled: Boolean(projectId),
    staleTime: 2 * 60 * 1000,
  });
}
