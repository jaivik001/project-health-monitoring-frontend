import { RepositoryResource } from '@/features/integrations/types';
import { formatSyncDate } from '@/features/integrations/utils';
import { ProviderStatus } from './ProviderStatus';
import { Button } from '@/shared/components/ui/Button';
import { SkeletonTable } from '@/shared/components/feedback/SkeletonCard';
import { Badge } from '@/shared/components/ui/Badge';
import { GitBranch, Lock, Globe, Link2, Unlink, ChevronLeft, ChevronRight } from 'lucide-react';

export interface RepositoryTableProps {
  repositories: RepositoryResource[];
  total: number;
  page: number;
  pageSize: number;
  isLoading?: boolean;
  canManage?: boolean;
  onPageChange: (page: number) => void;
  onMapRepo: (repo: RepositoryResource) => void;
  onUnmapRepo: (repo: RepositoryResource) => void;
}

export function RepositoryTable({
  repositories,
  total,
  page,
  pageSize,
  isLoading = false,
  canManage = true,
  onPageChange,
  onMapRepo,
  onUnmapRepo,
}: RepositoryTableProps) {
  const totalPages = Math.ceil(total / pageSize) || 1;

  if (isLoading) {
    return <SkeletonTable rows={5} />;
  }

  if (!repositories || repositories.length === 0) {
    return (
      <div className="phm-card p-12 text-center space-y-3">
        <GitBranch className="mx-auto h-10 w-10 text-gray-400 mb-1" />
        <h4 className="text-base font-bold text-gray-900 dark:text-gray-100">
          No Repositories Available
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
          No version control repositories found for this integration or project workspace.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Table Container */}
      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50/80 uppercase font-bold text-gray-500 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-400 tracking-wider">
            <tr>
              <th scope="col" className="py-3.5 px-4">
                Repository Name
              </th>
              <th scope="col" className="py-3.5 px-4">
                Branch
              </th>
              <th scope="col" className="py-3.5 px-4">
                Visibility
              </th>
              <th scope="col" className="py-3.5 px-4">
                Mapped Status
              </th>
              <th scope="col" className="py-3.5 px-4">
                Sync Status
              </th>
              <th scope="col" className="py-3.5 px-4 text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium text-gray-700 dark:text-gray-300">
            {repositories.map((repo) => {
              const isMapped = Boolean(repo.isMapped || repo.projectId);

              return (
                <tr
                  key={repo.id}
                  className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors"
                >
                  {/* Repository Name */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <GitBranch className="h-4 w-4 text-brand-600 dark:text-brand-400 shrink-0" />
                      <div>
                        <span className="font-bold text-gray-900 dark:text-gray-100 text-sm block">
                          {repo.fullName || repo.name}
                        </span>
                        <span className="text-[11px] text-gray-400 dark:text-gray-500">
                          Last sync: {formatSyncDate(repo.lastSyncAt)}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Branch */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                      {repo.defaultBranch || 'main'}
                    </span>
                  </td>

                  {/* Visibility */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {repo.isPrivate ? (
                      <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400 font-semibold">
                        <Lock className="h-3 w-3" /> Private
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                        <Globe className="h-3 w-3" /> Public
                      </span>
                    )}
                  </td>

                  {/* Mapped Status */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {isMapped ? (
                      <Badge variant="success">Mapped</Badge>
                    ) : (
                      <Badge variant="neutral">Not Mapped</Badge>
                    )}
                  </td>

                  {/* Sync Status */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <ProviderStatus status={repo.status || 'SYNCED'} />
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    {canManage && (
                      <div>
                        {isMapped ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onUnmapRepo(repo)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                            leftIcon={<Unlink className="h-3.5 w-3.5" />}
                          >
                            Unmap
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onMapRepo(repo)}
                            leftIcon={<Link2 className="h-3.5 w-3.5" />}
                          >
                            Map Repo
                          </Button>
                        )}
                      </div>
                    )}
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
          Showing <span className="font-bold text-gray-900 dark:text-gray-100">{repositories.length}</span> of{' '}
          <span className="font-bold text-gray-900 dark:text-gray-100">{total}</span> repositories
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
