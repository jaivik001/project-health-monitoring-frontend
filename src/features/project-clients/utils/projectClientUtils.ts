import { AVATAR_COLORS } from '@/features/project-clients/constants';
import { ClientContactType } from '@/features/project-clients/types';

export function getClientInitials(firstName?: string, lastName?: string): string {
  const f = firstName ? firstName.trim().charAt(0).toUpperCase() : '';
  const l = lastName ? lastName.trim().charAt(0).toUpperCase() : '';
  if (!f && !l) return 'C';
  return `${f}${l}`;
}

export function getClientAvatarColor(name?: string): string {
  const defaultColor = AVATAR_COLORS[0] || '#0EA5E9';
  if (!name) return defaultColor;
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % AVATAR_COLORS.length;
  const color = AVATAR_COLORS[index];
  return color || defaultColor;
}

export function getClientStatusBadgeVariant(isActive?: boolean): 'success' | 'warning' {
  return isActive !== false ? 'success' : 'warning';
}

export function getClientTypeLabel(clientType?: ClientContactType): string {
  switch (clientType) {
    case 'PRIMARY_CONTACT':
      return 'Primary Contact';
    case 'STAKEHOLDER':
      return 'Key Stakeholder';
    case 'TECHNICAL_CONTACT':
      return 'Technical Lead';
    case 'BILLING_CONTACT':
      return 'Billing Lead';
    default:
      return 'Client Contact';
  }
}

export function formatClientDate(dateString?: string): string {
  if (!dateString) return 'N/A';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
}
