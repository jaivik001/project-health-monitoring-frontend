import { AVATAR_COLORS } from '@/features/project-members/constants';

export function getUserInitials(firstName?: string, lastName?: string): string {
  const f = firstName ? firstName.trim().charAt(0).toUpperCase() : '';
  const l = lastName ? lastName.trim().charAt(0).toUpperCase() : '';
  if (!f && !l) return 'U';
  return `${f}${l}`;
}

export function getAvatarColor(name?: string): string {
  const defaultColor = AVATAR_COLORS[0] || '#4F46E5';
  if (!name) return defaultColor;
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % AVATAR_COLORS.length;
  const color = AVATAR_COLORS[index];
  return color || defaultColor;
}

export function getMemberStatusBadgeVariant(isActive?: boolean): 'success' | 'warning' {
  return isActive !== false ? 'success' : 'warning';
}

export function formatMemberDate(dateString?: string): string {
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
