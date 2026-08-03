import { ProjectPriority, ProjectStatus } from '@/features/projects/types';

export function getStatusBadgeVariant(
  status: ProjectStatus
): 'success' | 'info' | 'warning' | 'neutral' | 'danger' {
  switch (status) {
    case 'ACTIVE':
      return 'success';
    case 'PLANNING':
      return 'info';
    case 'ON_HOLD':
      return 'warning';
    case 'COMPLETED':
      return 'neutral';
    case 'ARCHIVED':
      return 'danger';
    default:
      return 'neutral';
  }
}

export function getPriorityBadgeVariant(
  priority: ProjectPriority
): 'neutral' | 'info' | 'warning' | 'danger' {
  switch (priority) {
    case 'LOW':
      return 'neutral';
    case 'MEDIUM':
      return 'info';
    case 'HIGH':
      return 'warning';
    case 'CRITICAL':
      return 'danger';
    default:
      return 'info';
  }
}

export function getHealthScoreColor(score?: number): {
  bg: string;
  text: string;
  border: string;
  label: string;
} {
  if (score === undefined || score === null) {
    return {
      bg: 'bg-gray-100 dark:bg-gray-800',
      text: 'text-gray-600 dark:text-gray-400',
      border: 'border-gray-200 dark:border-gray-700',
      label: 'N/A',
    };
  }

  if (score >= 80) {
    return {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
      text: 'text-emerald-700 dark:text-emerald-400',
      border: 'border-emerald-200 dark:border-emerald-800',
      label: 'Healthy',
    };
  }

  if (score >= 50) {
    return {
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      text: 'text-amber-700 dark:text-amber-400',
      border: 'border-amber-200 dark:border-amber-800',
      label: 'At Risk',
    };
  }

  return {
    bg: 'bg-red-50 dark:bg-red-950/40',
    text: 'text-red-700 dark:text-red-400',
    border: 'border-red-200 dark:border-red-800',
    label: 'Critical',
  };
}

export function formatDate(dateString?: string): string {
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
