export type ClientStatus = 'ACTIVE' | 'INACTIVE' | 'LEFT';

export type ClientContactType =
  | 'PRIMARY_CONTACT'
  | 'STAKEHOLDER'
  | 'TECHNICAL_CONTACT'
  | 'BILLING_CONTACT';

export interface OrganizationClientUser {
  id: number | string;
  firstName: string;
  lastName: string;
  email: string;
  role?: string;
  companyName?: string;
  phoneNumber?: string;
  avatarUrl?: string;
}

export interface ProjectClient {
  id: number | string;
  projectId: number | string;
  userId: number | string;
  clientType?: ClientContactType;
  canSubmitFeedback?: boolean;
  joinedAt?: string;
  leftAt?: string;
  isActive?: boolean;
  status?: ClientStatus;
  user?: OrganizationClientUser;
  createdAt?: string;
  updatedAt?: string;
}

export interface AssignProjectClientPayload {
  userId: number;
  clientType?: ClientContactType;
  canSubmitFeedback?: boolean;
  joinedAt: string;
}

export interface UpdateProjectClientPayload {
  id: number | string;
  clientType?: ClientContactType;
  canSubmitFeedback?: boolean;
  joinedAt?: string;
  leftAt?: string;
  isActive?: boolean;
}

export interface ProjectClientQueryParams {
  search?: string;
  status?: ClientStatus | 'ALL';
  page?: number;
  limit?: number;
}

export interface ProjectClientListResponse {
  clients: ProjectClient[];
  total: number;
  page?: number;
  limit?: number;
}
