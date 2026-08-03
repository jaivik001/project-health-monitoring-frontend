import { ClientAvatar } from './ClientAvatar';
import { StatusBadge } from './StatusBadge';
import { ProjectClient } from '@/features/project-clients/types';
import { formatClientDate, getClientTypeLabel } from '@/features/project-clients/utils';
import { Building2, Calendar, Edit, Eye, Mail, UserX } from 'lucide-react';

export interface ClientCardProps {
  client: ProjectClient;
  canManage?: boolean;
  onViewProfile: (client: ProjectClient) => void;
  onEditClient?: (client: ProjectClient) => void;
  onRemoveClient?: (client: ProjectClient) => void;
}

export function ClientCard({
  client,
  canManage = true,
  onViewProfile,
  onEditClient,
  onRemoveClient,
}: ClientCardProps) {
  const fullName =
    [client.user?.firstName, client.user?.lastName].filter(Boolean).join(' ') || 'Client Contact';

  return (
    <div className="phm-card-interactive flex flex-col justify-between p-5 space-y-4">
      {/* Header: Avatar, Name, Status */}
      <div className="flex items-start justify-between gap-3">
        <div
          onClick={() => onViewProfile(client)}
          className="flex items-center gap-3 cursor-pointer min-w-0"
        >
          <ClientAvatar
            firstName={client.user?.firstName}
            lastName={client.user?.lastName}
            avatarUrl={client.user?.avatarUrl}
            size="md"
          />

          <div className="min-w-0">
            <h4 className="font-bold text-gray-900 dark:text-gray-100 hover:text-brand-600 dark:hover:text-brand-400 truncate text-sm transition-colors">
              {fullName}
            </h4>
            <span className="text-[11px] text-gray-400 dark:text-gray-500 block">
              {getClientTypeLabel(client.clientType)}
            </span>
          </div>
        </div>

        <StatusBadge isActive={client.isActive} />
      </div>

      {/* Details: Email, Company, Date */}
      <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-3">
        <div className="flex items-center gap-2">
          <Building2 className="h-3.5 w-3.5 text-gray-400 shrink-0" />
          <span className="font-semibold text-gray-900 dark:text-gray-100 truncate">
            {client.user?.companyName || 'Enterprise Client'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Mail className="h-3.5 w-3.5 text-gray-400 shrink-0" />
          <span className="truncate">{client.user?.email || 'N/A'}</span>
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 text-gray-400 shrink-0" />
          <span>Assigned {formatClientDate(client.joinedAt)}</span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-end gap-1 pt-2 border-t border-gray-100 dark:border-gray-800">
        <button
          type="button"
          onClick={() => onViewProfile(client)}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
          title="View Profile"
        >
          <Eye className="h-3.5 w-3.5" />
        </button>

        {canManage && onEditClient && (
          <button
            type="button"
            onClick={() => onEditClient(client)}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
            title="Edit Client"
          >
            <Edit className="h-3.5 w-3.5" />
          </button>
        )}

        {canManage && onRemoveClient && (
          <button
            type="button"
            onClick={() => onRemoveClient(client)}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
            title="Remove Client"
          >
            <UserX className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
