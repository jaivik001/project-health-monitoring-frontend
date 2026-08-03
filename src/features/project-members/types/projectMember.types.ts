export type MemberStatus = 'ACTIVE' | 'INACTIVE' | 'LEFT';

export interface UserSummary {
  id: number | string;
  firstName: string;
  lastName: string;
  email: string;
  role?: string;
  avatarUrl?: string;
}

export interface ProjectRoleOption {
  id: number | string;
  name: string;
  description?: string;
  isSystemRole?: boolean;
}

export interface ProjectMember {
  id: number | string;
  projectId: number | string;
  userId: number | string;
  projectRoleId?: number | string;
  projectRoleName?: string;
  allocationPercentage?: number;
  joinedAt?: string;
  leftAt?: string;
  isActive?: boolean;
  isBillable?: boolean;
  status?: MemberStatus;
  user?: UserSummary;
  createdAt?: string;
  updatedAt?: string;
}

export interface AssignProjectMemberPayload {
  userId: number;
  projectRoleId: number;
  joinedAt: string;
  allocationPercentage?: number;
  isBillable?: boolean;
}

export interface UpdateProjectMemberPayload {
  id: number | string;
  projectRoleId?: number;
  allocationPercentage?: number;
  joinedAt?: string;
  leftAt?: string;
  isActive?: boolean;
  isBillable?: boolean;
}

export interface ProjectMemberQueryParams {
  search?: string;
  roleId?: number | string;
  status?: MemberStatus | 'ALL';
  page?: number;
  limit?: number;
}

export interface ProjectMemberListResponse {
  members: ProjectMember[];
  total: number;
  page?: number;
  limit?: number;
}
