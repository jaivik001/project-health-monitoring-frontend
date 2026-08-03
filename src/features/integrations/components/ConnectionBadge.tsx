import { Badge } from '@/shared/components/ui/Badge';
import { IntegrationConnectionStatus } from '@/features/integrations/types';

export interface ConnectionBadgeProps {
  status?: IntegrationConnectionStatus | 'CONNECTED' | 'NOT_CONNECTED' | 'COMING_SOON';
}

export function ConnectionBadge({ status = 'NOT_CONNECTED' }: ConnectionBadgeProps) {
  switch (status) {
    case 'CONNECTED':
      return <Badge variant="success">Connected</Badge>;
    case 'COMING_SOON':
      return <Badge variant="neutral">Coming Soon</Badge>;
    case 'NOT_CONNECTED':
    default:
      return <Badge variant="warning">Not Connected</Badge>;
  }
}
