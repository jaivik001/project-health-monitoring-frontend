export const HEALTH_QUERY_KEYS = {
  ALL: (projectId: string | number) => ['projects', projectId, 'health'] as const,
  LATEST: (projectId: string | number) => ['projects', projectId, 'health', 'latest'] as const,
  HISTORY: (projectId: string | number) => ['projects', projectId, 'health', 'history'] as const,
  BREAKDOWN: (projectId: string | number) => ['projects', projectId, 'health', 'breakdown'] as const,
  CONTRIBUTORS: (projectId: string | number) => ['projects', projectId, 'health', 'contributors'] as const,
  METADATA: (projectId: string | number) => ['projects', projectId, 'health', 'metadata'] as const,
};
