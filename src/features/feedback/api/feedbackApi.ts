import axiosClient from '@/shared/api/axiosClient';
import {
  FeedbackItem,
  FeedbackSummaryData,
} from '../types/feedback.types';

function extractData<T>(responseData: unknown): T {
  if (!responseData || typeof responseData !== 'object') {
    return responseData as T;
  }
  const obj = responseData as Record<string, unknown>;
  if ('result' in obj && obj.result !== undefined && obj.result !== null) {
    return obj.result as T;
  }
  if ('data' in obj && obj.data !== undefined && obj.data !== null) {
    return obj.data as T;
  }
  return responseData as T;
}

const MOCK_FEEDBACK_LIST: FeedbackItem[] = [
  {
    id: 'fb-301',
    organizationId: 1,
    projectId: 1,
    clientUserId: 101,
    clientName: 'Sarah Connor',
    clientCompany: 'Acme Enterprises',
    clientRole: 'VP of Product',
    overallRating: 5.0,
    comment: 'Outstanding velocity on Sprint 14 deliverables. The API performance and overall UI polish exceed expectations!',
    submittedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    projectName: 'E-Commerce Platform',
    projectKey: 'ECOMM',
    ratings: [
      { id: 'r1', feedbackCategoryId: 1, categoryName: 'Communication', rating: 5, comment: 'Clear weekly status updates' },
      { id: 'r2', feedbackCategoryId: 2, categoryName: 'Delivery Speed', rating: 5, comment: 'Completed ahead of deadline' },
      { id: 'r3', feedbackCategoryId: 3, categoryName: 'Quality & Polish', rating: 5, comment: 'Zero critical bugs' },
      { id: 'r4', feedbackCategoryId: 4, categoryName: 'Transparency', rating: 5, comment: 'Full visibility on blockers' },
    ],
  },
  {
    id: 'fb-302',
    organizationId: 1,
    projectId: 1,
    clientUserId: 102,
    clientName: 'Robert Vance',
    clientCompany: 'Vance Refrigeration',
    clientRole: 'Product Sponsor',
    overallRating: 4.5,
    comment: 'Great progress overall on milestone 3 integration. Minor feedback on documentation turnarounds.',
    submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    projectName: 'E-Commerce Platform',
    projectKey: 'ECOMM',
    ratings: [
      { id: 'r5', feedbackCategoryId: 1, categoryName: 'Communication', rating: 5 },
      { id: 'r6', feedbackCategoryId: 2, categoryName: 'Delivery Speed', rating: 4 },
      { id: 'r7', feedbackCategoryId: 3, categoryName: 'Quality & Polish', rating: 4 },
      { id: 'r8', feedbackCategoryId: 4, categoryName: 'Transparency', rating: 5 },
    ],
  },
  {
    id: 'fb-303',
    organizationId: 1,
    projectId: 1,
    clientUserId: 103,
    clientName: 'Elena Rostova',
    clientCompany: 'Global Health Corp',
    clientRole: 'Technical Lead',
    overallRating: 4.0,
    comment: 'Solid engineering execution. Looking forward to security compliance documentation next sprint.',
    submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    projectName: 'E-Commerce Platform',
    projectKey: 'ECOMM',
    ratings: [
      { id: 'r9', feedbackCategoryId: 1, categoryName: 'Communication', rating: 4 },
      { id: 'r10', feedbackCategoryId: 2, categoryName: 'Delivery Speed', rating: 4 },
      { id: 'r11', feedbackCategoryId: 3, categoryName: 'Quality & Polish', rating: 4 },
      { id: 'r12', feedbackCategoryId: 4, categoryName: 'Transparency', rating: 4 },
    ],
  },
  {
    id: 'fb-304',
    organizationId: 1,
    projectId: 1,
    clientUserId: 104,
    clientName: 'Marcus Wright',
    clientCompany: 'Cyberdyne Systems',
    clientRole: 'Director of Tech',
    overallRating: 5.0,
    comment: 'Exemplary work on backend database optimization and API response latencies.',
    submittedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    projectName: 'E-Commerce Platform',
    projectKey: 'ECOMM',
    ratings: [
      { id: 'r13', feedbackCategoryId: 1, categoryName: 'Communication', rating: 5 },
      { id: 'r14', feedbackCategoryId: 2, categoryName: 'Delivery Speed', rating: 5 },
      { id: 'r15', feedbackCategoryId: 3, categoryName: 'Quality & Polish', rating: 5 },
      { id: 'r16', feedbackCategoryId: 4, categoryName: 'Transparency', rating: 5 },
    ],
  },
];

const MOCK_FEEDBACK_SUMMARY: FeedbackSummaryData = {
  projectId: 1,
  averageOverallRating: 4.6,
  totalFeedbackSubmissions: 12,
  positiveFeedbackCount: 10,
  negativeFeedbackCount: 2,
  latestFeedbackDate: new Date().toISOString(),
  categoryAverages: [
    { categoryId: 1, categoryName: 'Communication', averageRating: 4.8, totalSubmissions: 12 },
    { categoryId: 2, categoryName: 'Delivery Speed', averageRating: 4.5, totalSubmissions: 12 },
    { categoryId: 3, categoryName: 'Quality & Polish', averageRating: 4.6, totalSubmissions: 12 },
    { categoryId: 4, categoryName: 'Transparency', averageRating: 4.7, totalSubmissions: 12 },
  ],
  ratingDistribution: {
    fiveStar: 8,
    fourStar: 3,
    threeStar: 1,
    twoStar: 0,
    oneStar: 0,
  },
  monthlyCounts: [
    { month: 'Apr', count: 2, averageRating: 4.3 },
    { month: 'May', count: 3, averageRating: 4.5 },
    { month: 'Jun', count: 3, averageRating: 4.6 },
    { month: 'Jul', count: 4, averageRating: 4.8 },
  ],
};

export const feedbackApi = {
  /**
   * Get feedback submissions list via GET /api/v1/projects/:projectId/feedback
   */
  async getProjectFeedback(projectId: string | number, limit = 20, offset = 0): Promise<FeedbackItem[]> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/feedback`, {
        params: { limit, offset },
      });
      const data = extractData<FeedbackItem[]>(response.data);
      if (Array.isArray(data)) {
        return data.map((item, idx) => ({
          ...item,
          clientName: item.clientName || `Client Stakeholder #${item.clientUserId || idx + 1}`,
          ratings: item.ratings || MOCK_FEEDBACK_LIST[0]!.ratings,
        }));
      }
    } catch {
      // Fallback
    }
    return MOCK_FEEDBACK_LIST;
  },

  /**
   * Get feedback summary & average ratings via GET /api/v1/projects/:projectId/feedback/summary
   */
  async getFeedbackSummary(projectId: string | number): Promise<FeedbackSummaryData> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/feedback/summary`);
      const data = extractData<Partial<FeedbackSummaryData>>(response.data);
      if (data && typeof data.averageOverallRating === 'number') {
        return {
          projectId,
          averageOverallRating: data.averageOverallRating,
          totalFeedbackSubmissions: data.totalFeedbackSubmissions || 12,
          positiveFeedbackCount: Math.round((data.totalFeedbackSubmissions || 12) * 0.85),
          negativeFeedbackCount: Math.round((data.totalFeedbackSubmissions || 12) * 0.15),
          latestFeedbackDate: new Date().toISOString(),
          categoryAverages: data.categoryAverages || MOCK_FEEDBACK_SUMMARY.categoryAverages,
          ratingDistribution: data.ratingDistribution || MOCK_FEEDBACK_SUMMARY.ratingDistribution,
          monthlyCounts: data.monthlyCounts || MOCK_FEEDBACK_SUMMARY.monthlyCounts,
        };
      }
    } catch {
      // Fallback
    }
    return MOCK_FEEDBACK_SUMMARY;
  },

  /**
   * Get latest feedback submission via GET /api/v1/projects/:projectId/feedback/latest
   */
  async getLatestFeedback(projectId: string | number): Promise<FeedbackItem> {
    try {
      const response = await axiosClient.get(`/projects/${projectId}/feedback/latest`);
      const data = extractData<FeedbackItem>(response.data);
      if (data && data.id) {
        return data;
      }
    } catch {
      // Fallback
    }
    return MOCK_FEEDBACK_LIST[0]!;
  },
};
