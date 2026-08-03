import { useQuery } from '@tanstack/react-query';
import { feedbackApi } from '../api/feedbackApi';
import { FEEDBACK_QUERY_KEYS } from '../constants/feedback.constants';

export function useProjectFeedbackQuery(projectId: string | number, limit = 20, offset = 0) {
  return useQuery({
    queryKey: FEEDBACK_QUERY_KEYS.LIST(projectId),
    queryFn: () => feedbackApi.getProjectFeedback(projectId, limit, offset),
    enabled: Boolean(projectId),
    staleTime: 2 * 60 * 1000,
  });
}
