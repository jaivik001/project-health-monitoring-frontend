import { Badge } from '@/shared/components/ui/Badge';
import { getMemberStatusBadgeVariant } from '@/features/project-members/utils';

export interface MemberStatusBadgeProps {
  isActive?: boolean;
  statusLabel?: string;
}

export function MemberStatusBadge({ isActive, statusLabel }: MemberStatusBadgeProps) {
  const variant = getMemberStatusBadgeVariant(isActive);
  const label = statusLabel || (isActive !== false ? 'Active' : 'Inactive');

  return <Badge variant={variant}>{label}</Badge>;
}
