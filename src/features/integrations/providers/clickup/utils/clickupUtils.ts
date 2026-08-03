export function getClickUpSyncProgress(syncedTasks = 0, totalTasks = 0): number {
  if (!totalTasks || totalTasks <= 0) return 0;
  const progress = Math.round((syncedTasks / totalTasks) * 100);
  return Math.min(100, Math.max(0, progress));
}

export function formatClickUpDuration(seconds?: number): string {
  if (!seconds || seconds <= 0) return '0s';
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const remSecs = seconds % 60;
  return `${mins}m ${remSecs}s`;
}

export function formatClickUpDate(dateString?: string): string {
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

export function getClickUpSyncBadgeVariant(
  status?: string
): 'success' | 'danger' | 'warning' | 'neutral' {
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
    default:
      return 'neutral';
  }
}
