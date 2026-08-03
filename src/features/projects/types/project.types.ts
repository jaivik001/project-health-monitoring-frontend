export type ProjectStatus = 'PLANNING' | 'ACTIVE' | 'ON_HOLD' | 'COMPLETED' | 'ARCHIVED';

export type ProjectPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type ProjectWorkspaceTab =
  | 'overview'
  | 'members'
  | 'clients'
  | 'integrations'
  | 'health'
  | 'risks'
  | 'feedback'
  | 'reports'
  | 'settings';

export interface Project {
  id: string | number;
  organizationId?: string | number;
  name: string;
  slug?: string;
  projectKey?: string;
  description?: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  startDate?: string;
  endDate?: string;
  estimatedHours?: number;
  healthScore?: number; // 0 - 100 placeholder score
  healthWeight?: number;
  color?: string;
  iconMediaId?: number;
  repositoryCount?: number;
  integrationCount?: number;
  memberCount?: number;
  clientCount?: number;
  ownerName?: string;
  projectManagerName?: string;
  owner?: { id?: string; name?: string; avatarUrl?: string };
  projectManager?: { id?: string; name?: string; avatarUrl?: string };
  createdBy?: string | number;
  updatedBy?: string | number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProjectPayload {
  name: string;
  projectKey?: string;
  description?: string;
  status?: ProjectStatus;
  priority?: ProjectPriority;
  startDate?: string;
  endDate?: string;
  estimatedHours?: number;
  healthWeight?: number;
  color?: string;
  organizationId?: string | number;
}

export interface UpdateProjectPayload extends Partial<CreateProjectPayload> {
  id: string | number;
}

export interface ProjectQueryParams {
  keyword?: string;
  status?: ProjectStatus | 'ALL';
  priority?: ProjectPriority | 'ALL';
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

export interface ProjectListResponse {
  projects: Project[];
  total: number;
  page?: number;
  limit?: number;
}
