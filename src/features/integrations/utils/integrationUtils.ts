import { SyncLogStatus } from '@/features/integrations/types';

export function getSyncStatusBadgeVariant(
  status?: SyncLogStatus | string
): 'success' | 'danger' | 'warning' | 'info' | 'neutral' {
  switch (status?.toUpperCase()) {
    case 'SUCCESS':
    case 'SYNCED':
      return 'success';
    case 'FAILED':
    case 'ERROR':
      return 'danger';
    case 'IN_PROGRESS':
    case 'SYNCING':
      return 'warning';
    case 'OUT_OF_SYNC':
      return 'info';
    default:
      return 'neutral';
  }
}

export function getSyncStatusLabel(status?: SyncLogStatus | string): string {
  switch (status?.toUpperCase()) {
    case 'SUCCESS':
    case 'SYNCED':
      return 'Success';
    case 'FAILED':
    case 'ERROR':
      return 'Failed';
    case 'IN_PROGRESS':
    case 'SYNCING':
      return 'Syncing...';
    case 'OUT_OF_SYNC':
      return 'Pending Sync';
    default:
      return 'Idle';
  }
}

export function formatSyncDate(dateString?: string): string {
  if (!dateString) return 'Never synced';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateString;
  }
}
