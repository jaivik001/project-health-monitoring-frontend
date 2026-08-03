import { ClientAvatar } from './ClientAvatar';
import { StatusBadge } from './StatusBadge';
import { ProjectClient } from '@/features/project-clients/types';
import { formatClientDate, getClientTypeLabel } from '@/features/project-clients/utils';
import { Button } from '@/shared/components/ui/Button';
import { SkeletonTable } from '@/shared/components/feedback/SkeletonCard';
import { EmptyClientsState } from './EmptyClientsState';
import { ChevronLeft, ChevronRight, Edit, Eye, UserX, Building2 } from 'lucide-react';

export interface ClientsTableProps {
  clients: ProjectClient[];
  total: number;
  page: number;
  pageSize: number;
  isLoading?: boolean;
  canManage?: boolean;
  onPageChange: (page: number) => void;
  onViewProfile: (client: ProjectClient) => void;
  onEditClient?: (client: ProjectClient) => void;
  onRemoveClient?: (client: ProjectClient) => void;
  onAssignClient?: () => void;
}

export function ClientsTable({
  clients,
  total,
  page,
  pageSize,
  isLoading = false,
  canManage = true,
  onPageChange,
  onViewProfile,
  onEditClient,
  onRemoveClient,
  onAssignClient,
}: ClientsTableProps) {
  const totalPages = Math.ceil(total / pageSize) || 1;

  if (isLoading) {
    return <SkeletonTable rows={5} />;
  }

  if (!clients || clients.length === 0) {
    return <EmptyClientsState onAssignClient={onAssignClient} canManage={canManage} />;
  }

  return (
    <div className="space-y-4">
      {/* Table Container */}
      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50/80 uppercase font-bold text-gray-500 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-400 tracking-wider">
            <tr>
              <th scope="col" className="py-3.5 px-4">
                Client Contact
              </th>
              <th scope="col" className="py-3.5 px-4">
                Email
              </th>
              <th scope="col" className="py-3.5 px-4">
                Company
              </th>
              <th scope="col" className="py-3.5 px-4">
                Status
              </th>
              <th scope="col" className="py-3.5 px-4">
                Assigned Date
              </th>
              <th scope="col" className="py-3.5 px-4 text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium text-gray-700 dark:text-gray-300">
            {clients.map((client) => {
              const fullName =
                [client.user?.firstName, client.user?.lastName].filter(Boolean).join(' ') ||
                'Client Contact';

              return (
                <tr
                  key={client.id}
                  className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors"
                >
                  {/* Avatar & Name */}
                  <td className="py-3.5 px-4">
                    <div
                      onClick={() => onViewProfile(client)}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <ClientAvatar
                        firstName={client.user?.firstName}
                        lastName={client.user?.lastName}
                        avatarUrl={client.user?.avatarUrl}
                        size="md"
                      />
                      <div className="min-w-0">
                        <span className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 truncate block text-sm transition-colors">
                          {fullName}
                        </span>
                        <span className="text-[11px] text-gray-400 dark:text-gray-500">
                          {getClientTypeLabel(client.clientType)}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-gray-600 dark:text-gray-400">
                    {client.user?.email || 'N/A'}
                  </td>

                  {/* Company */}
                  <td className="py-3.5 px-4 whitespace-nowrap font-semibold text-gray-900 dark:text-gray-100">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                      <span>{client.user?.companyName || 'Enterprise Client'}</span>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <StatusBadge isActive={client.isActive} />
                  </td>

                  {/* Assigned Date */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                    {formatClientDate(client.joinedAt)}
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onViewProfile(client)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
                        title="View Profile Summary"
                        aria-label="View client profile"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>

                      {canManage && onEditClient && (
                        <button
                          type="button"
                          onClick={() => onEditClient(client)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
                          title="Edit Client Assignment"
                          aria-label="Edit client"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                      )}

                      {canManage && onRemoveClient && (
                        <button
                          type="button"
                          onClick={() => onRemoveClient(client)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                          title="Remove from Project"
                          aria-label="Remove client"
                        >
                          <UserX className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 dark:text-gray-400 pt-2">
        <div>
          Showing <span className="font-bold text-gray-900 dark:text-gray-100">{clients.length}</span> of{' '}
          <span className="font-bold text-gray-900 dark:text-gray-100">{total}</span> clients
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            leftIcon={<ChevronLeft className="h-4 w-4" />}
          >
            Previous
          </Button>

          <span className="px-2 font-medium">
            Page {page} of {totalPages}
          </span>

          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            rightIcon={<ChevronRight className="h-4 w-4" />}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
