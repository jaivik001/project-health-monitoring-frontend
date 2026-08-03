import { ProjectRoleOption } from '@/features/project-members/types';

export const MEMBER_STATUS_OPTIONS = [
  { label: 'All Statuses', value: 'ALL' },
  { label: 'Active', value: 'ACTIVE' },
  { label: 'Inactive', value: 'INACTIVE' },
  { label: 'Left Project', value: 'LEFT' },
];

export const DEFAULT_PROJECT_ROLES: ProjectRoleOption[] = [
  { id: 1, name: 'Project Lead', description: 'Overall technical and delivery management', isSystemRole: true },
  { id: 2, name: 'Frontend Engineer', description: 'User interface & client application development', isSystemRole: true },
  { id: 3, name: 'Backend Engineer', description: 'API services & database management', isSystemRole: true },
  { id: 4, name: 'Fullstack Engineer', description: 'End-to-end feature delivery', isSystemRole: true },
  { id: 5, name: 'QA & Test Engineer', description: 'Quality assurance and automated testing', isSystemRole: true },
  { id: 6, name: 'DevOps & Cloud Engineer', description: 'CI/CD pipelines & infrastructure management', isSystemRole: true },
  { id: 7, name: 'UI/UX Designer', description: 'Product design and interface specifications', isSystemRole: true },
];

export const AVATAR_COLORS = [
  '#4F46E5', // Indigo
  '#059669', // Emerald
  '#D97706', // Amber
  '#DC2626', // Red
  '#2563EB', // Blue
  '#7C3AED', // Purple
  '#0891B2', // Cyan
  '#DB2777', // Pink
];

export const DEFAULT_PAGE_SIZE = 10;
