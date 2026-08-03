import { Badge } from '@/shared/components/ui/Badge';

export interface RoleBadgeProps {
  roleName?: string;
}

export function RoleBadge({ roleName }: RoleBadgeProps) {
  const role = roleName || 'Member';

  let variant: 'brand' | 'info' | 'warning' | 'neutral' = 'neutral';

  if (/lead|manager|owner/i.test(role)) {
    variant = 'brand';
  } else if (/frontend|backend|engineer|developer/i.test(role)) {
    variant = 'info';
  } else if (/qa|test|devops/i.test(role)) {
    variant = 'warning';
  }

  return <Badge variant={variant}>{role}</Badge>;
}
