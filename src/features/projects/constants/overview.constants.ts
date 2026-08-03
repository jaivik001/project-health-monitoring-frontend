export const PROJECT_OVERVIEW_QUERY_KEYS = {
  ALL: (projectId: string | number) => ['projects', projectId, 'overview'] as const,
  DASHBOARD: (projectId: string | number) => ['projects', projectId, 'overview', 'dashboard'] as const,
  ACTIVITIES: (projectId: string | number) => ['projects', projectId, 'overview', 'activities'] as const,
  FEEDBACK: (projectId: string | number) => ['projects', projectId, 'overview', 'feedback'] as const,
  DEADLINES: (projectId: string | number) => ['projects', projectId, 'overview', 'deadlines'] as const,
  TEAM_AND_CLIENTS: (projectId: string | number) => ['projects', projectId, 'overview', 'team-clients'] as const,
  INTEGRATIONS: (projectId: string | number) => ['projects', projectId, 'overview', 'integrations'] as const,
};
