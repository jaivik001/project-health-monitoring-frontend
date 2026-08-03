import { Badge } from '@/shared/components/ui/Badge';
import { getClientStatusBadgeVariant } from '@/features/project-clients/utils';

export interface StatusBadgeProps {
  isActive?: boolean;
  statusLabel?: string;
}

export function StatusBadge({ isActive, statusLabel }: StatusBadgeProps) {
  const variant = getClientStatusBadgeVariant(isActive);
  const label = statusLabel || (isActive !== false ? 'Active' : 'Inactive');

  return <Badge variant={variant}>{label}</Badge>;
}
