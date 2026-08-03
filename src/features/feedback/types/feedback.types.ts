export interface CategoryRatingItem {
  id: string | number;
  feedbackCategoryId: number;
  categoryName: string;
  rating: number;
  comment?: string;
}

export interface FeedbackItem {
  id: string | number;
  organizationId: string | number;
  projectId: string | number;
  clientUserId: string | number;
  clientName: string;
  clientCompany?: string;
  clientRole?: string;
  overallRating: number;
  comment?: string;
  submittedAt: string;
  createdAt: string;
  ratings: CategoryRatingItem[];
  projectName?: string;
  projectKey?: string;
}

export interface CategoryAverageRating {
  categoryId: number;
  categoryName: string;
  averageRating: number;
  totalSubmissions: number;
}

export interface FeedbackSummaryData {
  projectId: string | number;
  averageOverallRating: number;
  totalFeedbackSubmissions: number;
  positiveFeedbackCount: number;
  negativeFeedbackCount: number;
  latestFeedbackDate: string;
  categoryAverages: CategoryAverageRating[];
  ratingDistribution: {
    fiveStar: number;
    fourStar: number;
    threeStar: number;
    twoStar: number;
    oneStar: number;
  };
  monthlyCounts: {
    month: string;
    count: number;
    averageRating: number;
  }[];
}

export interface FeedbackFilterParams {
  searchKeyword?: string;
  rating?: number | 'ALL';
  sortBy?: 'submittedAt' | 'overallRating';
  sortOrder?: 'ASC' | 'DESC';
  page?: number;
  limit?: number;
}
