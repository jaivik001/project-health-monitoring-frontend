import { Badge } from '@/shared/components/ui/Badge';
import { getSyncStatusBadgeVariant, getSyncStatusLabel } from '@/features/integrations/utils';

export interface ProviderStatusProps {
  status?: string;
}

export function ProviderStatus({ status = 'IDLE' }: ProviderStatusProps) {
  const variant = getSyncStatusBadgeVariant(status);
  const label = getSyncStatusLabel(status);

  return <Badge variant={variant}>{label}</Badge>;
}
