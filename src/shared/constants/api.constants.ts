export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    PROFILE: '/users/profile',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    LOGOUT: '/auth/logout',
  },
  USERS: {
    PROFILE: '/users/profile',
    UPDATE: '/users',
    CHANGE_PASSWORD: '/change-password',
  },
  ORGANIZATIONS: {
    BASE: '/organizations',
    CREATE: '/organizations',
    CURRENT: '/organizations',
    BY_ID: (id: string | number) => `/organizations/${id}`,
    UPDATE: (id: string | number) => `/organizations/${id}`,
  },
  PROJECTS: {
    BASE: '/projects',
    BY_ID: (id: string | number) => `/projects/${id}`,
    MEMBERS: (id: string | number) => `/projects/${id}/members`,
    HEALTH: (id: string | number) => `/projects/${id}/health`,
  },
  METRICS: {
    BASE: '/metrics',
    SUMMARY: '/metrics/summary',
  },
  HEALTH: {
    RULES: '/health-rules',
    EVALUATE: '/health/evaluate',
  },
  RISKS: {
    BASE: '/risks',
  },
  INTEGRATIONS: {
    BASE: '/integrations',
    GITHUB: '/integrations/github',
    JIRA: '/integrations/jira',
  },
  FEEDBACK: {
    BASE: '/feedback',
  },
  NOTIFICATIONS: {
    BASE: '/notifications',
    MARK_READ: (id: string | number) => `/notifications/${id}/read`,
  },
  DASHBOARD: {
    BASE: '/dashboard',
    ROLE_BASED: '/dashboard',
    OWNER: '/dashboard/owner',
    PROJECT_MANAGER: '/dashboard/project-manager',
    DEVELOPER: '/dashboard/developer',
    CLIENT: '/dashboard/client',
    PROJECT_BY_ID: (id: string | number) => `/dashboard/projects/${id}`,
    CLEAR_CACHE: '/dashboard/cache/clear',
    ORGANIZATION_HEALTH: '/dashboard/owner',
    PROJECTS_SUMMARY: '/dashboard/owner',
    HEALTH_DISTRIBUTION: '/dashboard/owner',
    RISK_SUMMARY: '/dashboard/owner',
    INTEGRATION_STATUS: '/dashboard/owner',
    RECENT_PROJECTS: '/dashboard/owner',
    RECENT_ACTIVITIES: '/dashboard/owner',
    CLIENT_FEEDBACK: '/dashboard/owner',
  },
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
} as const;
