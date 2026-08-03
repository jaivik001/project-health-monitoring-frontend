import { ClientContactType } from '@/features/project-clients/types';

export const CLIENT_STATUS_OPTIONS = [
  { label: 'All Statuses', value: 'ALL' },
  { label: 'Active', value: 'ACTIVE' },
  { label: 'Inactive', value: 'INACTIVE' },
  { label: 'Left Project', value: 'LEFT' },
];

export const CLIENT_TYPE_OPTIONS: { label: string; value: ClientContactType }[] = [
  { label: 'Primary Contact', value: 'PRIMARY_CONTACT' },
  { label: 'Stakeholder', value: 'STAKEHOLDER' },
  { label: 'Technical Contact', value: 'TECHNICAL_CONTACT' },
  { label: 'Billing Contact', value: 'BILLING_CONTACT' },
];

export const AVATAR_COLORS = [
  '#0EA5E9', // Sky
  '#10B981', // Emerald
  '#8B5CF6', // Purple
  '#F59E0B', // Amber
  '#EC4899', // Pink
  '#6366F1', // Indigo
  '#14B8A6', // Teal
];

export const DEFAULT_PAGE_SIZE = 10;
