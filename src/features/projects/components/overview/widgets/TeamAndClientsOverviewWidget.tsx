import { Users, Building } from 'lucide-react';
import { OverviewWidgetWrapper } from '../OverviewWidgetWrapper';
import { ProjectTeamAndClientsData } from '../../../types/overview.types';
import { Avatar } from '@/shared/components/ui/Avatar';

export interface TeamAndClientsOverviewWidgetProps {
  data?: ProjectTeamAndClientsData;
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
}

export function TeamAndClientsOverviewWidget({
  data,
  isLoading,
  isError,
  onRefresh,
}: TeamAndClientsOverviewWidgetProps) {
  const members = data?.members || [];
  const clients = data?.clients || [];

  return (
    <OverviewWidgetWrapper
      title="Team Members & Clients"
      subtitle="Assigned engineering personnel & client stakeholders"
      icon={<Users className="h-5 w-5 text-blue-500" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={!data || (members.length === 0 && clients.length === 0)}
      emptyTitle="No team or client data"
      emptyDescription="Assigned team members and client contacts will appear here."
      onRefresh={onRefresh}
      updatedAt={data?.updatedAt}
    >
      {data && (
        <div className="space-y-4">
          {/* Engineering Members */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-blue-500" />
              Team Members ({members.length})
            </h4>
            {members.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {members.map((m) => (
                  <div key={m.id} className="flex items-center gap-2 p-2 rounded-lg bg-gray-50/60 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800">
                    <Avatar name={m.name} size="sm" />
                    <div className="flex flex-col min-w-0">
                      <span className="font-semibold text-xs text-gray-900 dark:text-gray-100 truncate">{m.name}</span>
                      <span className="text-[10px] text-gray-500 truncate">{m.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">No assigned team members.</p>
            )}
          </div>

          {/* Client Stakeholders */}
          <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-gray-800">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Building className="h-3.5 w-3.5 text-purple-500" />
              Client Contacts ({clients.length})
            </h4>
            {clients.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {clients.map((c) => (
                  <div key={c.id} className="flex items-center gap-2 p-2 rounded-lg bg-purple-50/40 dark:bg-purple-950/20 border border-purple-100/50 dark:border-purple-900/30">
                    <Avatar name={c.name} size="sm" />
                    <div className="flex flex-col min-w-0">
                      <span className="font-semibold text-xs text-gray-900 dark:text-gray-100 truncate">{c.name}</span>
                      <span className="text-[10px] text-purple-700 dark:text-purple-300 truncate">{c.companyName} ({c.role})</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">No client contacts assigned.</p>
            )}
          </div>
        </div>
      )}
    </OverviewWidgetWrapper>
  );
}
