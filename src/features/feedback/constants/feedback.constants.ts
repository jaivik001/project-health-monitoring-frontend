export const FEEDBACK_QUERY_KEYS = {
  ALL: (projectId: string | number) => ['projects', projectId, 'feedback'] as const,
  LIST: (projectId: string | number) => ['projects', projectId, 'feedback', 'list'] as const,
  SUMMARY: (projectId: string | number) => ['projects', projectId, 'feedback', 'summary'] as const,
  LATEST: (projectId: string | number) => ['projects', projectId, 'feedback', 'latest'] as const,
  DETAILS: (feedbackId: string | number) => ['feedback', 'details', feedbackId] as const,
};

export const RATING_FILTER_OPTIONS = [
  { label: 'All Ratings', value: 'ALL' },
  { label: '5 Stars (Excellent)', value: 5 },
  { label: '4 Stars (Good)', value: 4 },
  { label: '3 Stars (Average)', value: 3 },
  { label: '2 Stars (Fair)', value: 2 },
  { label: '1 Star (Poor)', value: 1 },
];
