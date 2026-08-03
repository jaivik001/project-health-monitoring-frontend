import { useEffect } from 'react';
import { X, Mail, Phone, Building2, FolderKanban, MessageSquareQuote, CheckCircle2 } from 'lucide-react';
import { ClientAvatar } from './ClientAvatar';
import { StatusBadge } from './StatusBadge';
import { ProjectClient } from '@/features/project-clients/types';
import { formatClientDate, getClientTypeLabel } from '@/features/project-clients/utils';
import { useClientProjects } from '@/features/project-clients/api';

export interface ClientProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  client: ProjectClient | null;
}

export function ClientProfileDrawer({
  isOpen,
  onClose,
  client,
}: ClientProfileDrawerProps) {
  const { data: clientProjectsData, isLoading: isLoadingProjects } = useClientProjects(
    client?.userId || client?.user?.id
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !client) return null;

  const fullName =
    [client.user?.firstName, client.user?.lastName].filter(Boolean).join(' ') || 'Client Contact';

  const assignedProjectsCount = clientProjectsData?.total ?? 1;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-250">
          {/* Header */}
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Client Profile Summary
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors"
                aria-label="Close profile drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <ClientAvatar
                firstName={client.user?.firstName}
                lastName={client.user?.lastName}
                avatarUrl={client.user?.avatarUrl}
                size="lg"
              />
              <div className="space-y-1 min-w-0">
                <h3 className="text-xl font-extrabold text-gray-900 dark:text-gray-100 truncate">
                  {fullName}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-500">
                    {getClientTypeLabel(client.clientType)}
                  </span>
                  <StatusBadge isActive={client.isActive} />
                </div>
              </div>
            </div>
          </div>

          {/* Body Details */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
            {/* Contact Info Box */}
            <div className="space-y-3 rounded-2xl border border-gray-200/80 bg-gray-50/60 p-4 dark:border-gray-800 dark:bg-gray-950/60">
              <div className="flex items-center gap-2.5 text-gray-700 dark:text-gray-300">
                <Building2 className="h-4 w-4 text-sky-500 shrink-0" />
                <span className="font-bold text-gray-900 dark:text-gray-100 truncate">
                  {client.user?.companyName || 'Enterprise Client'}
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-gray-700 dark:text-gray-300">
                <Mail className="h-4 w-4 text-gray-400 shrink-0" />
                <span className="font-medium text-gray-900 dark:text-gray-100 truncate">
                  {client.user?.email || 'N/A'}
                </span>
              </div>

              {client.user?.phoneNumber && (
                <div className="flex items-center gap-2.5 text-gray-700 dark:text-gray-300">
                  <Phone className="h-4 w-4 text-gray-400 shrink-0" />
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {client.user.phoneNumber}
                  </span>
                </div>
              )}
            </div>

            {/* Assignments Stats */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Client Workspace Statistics
              </h4>

              <div className="grid grid-cols-2 gap-3">
                <div className="phm-card p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <FolderKanban className="h-4 w-4 text-sky-500" />
                    <span>Assigned Projects</span>
                  </div>
                  <div className="text-xl font-extrabold text-gray-900 dark:text-gray-100">
                    {isLoadingProjects ? '...' : assignedProjectsCount}
                  </div>
                </div>

                <div className="phm-card p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <span>Feedback Privileges</span>
                  </div>
                  <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 pt-1">
                    {client.canSubmitFeedback !== false ? 'Enabled' : 'Disabled'}
                  </div>
                </div>
              </div>
            </div>

            {/* Latest Feedback Summary Placeholder */}
            <div className="space-y-3 rounded-2xl border border-gray-200/80 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-800">
                <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                  <MessageSquareQuote className="h-4 w-4 text-sky-500" />
                  Latest Feedback Summary
                </h4>
                <span className="text-[10px] font-semibold text-gray-400">Placeholder</span>
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                "Overall project velocity and delivery milestones are meeting expectations. Sprint demo outcomes were highly satisfactory."
              </p>

              <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1">
                <span>Submitted by {fullName}</span>
                <span>Assigned {formatClientDate(client.joinedAt)}</span>
              </div>
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 text-center">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
            >
              Close Drawer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
