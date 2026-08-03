import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link2, X, GitBranch } from 'lucide-react';
import { mapRepositorySchema, MapRepositoryFormData } from '@/features/integrations/validation';
import { MapRepositoryPayload, RepositoryResource } from '@/features/integrations/types';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';

export interface RepositoryMappingModalProps {
  isOpen: boolean;
  onClose: () => void;
  repository: RepositoryResource | null;
  projectId: string | number;
  integrationId?: string | number;
  onSubmit: (payload: MapRepositoryPayload) => void;
  isLoading?: boolean;
}

export function RepositoryMappingModal({
  isOpen,
  onClose,
  repository,
  projectId,
  integrationId = 1,
  onSubmit,
  isLoading = false,
}: RepositoryMappingModalProps) {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<MapRepositoryFormData>({
    resolver: zodResolver(mapRepositorySchema),
    defaultValues: {
      externalResourceId: repository?.externalResourceId || '',
      name: repository?.name || '',
      fullName: repository?.fullName || '',
      defaultBranch: repository?.defaultBranch || 'main',
    },
  });

  useEffect(() => {
    if (repository) {
      setValue('externalResourceId', repository.externalResourceId || String(repository.id));
      setValue('name', repository.name || '');
      setValue('fullName', repository.fullName || repository.name || '');
      setValue('defaultBranch', repository.defaultBranch || 'main');
    }
  }, [repository, setValue]);

  if (!isOpen || !repository) return null;

  const handleFormSubmit = (data: MapRepositoryFormData) => {
    onSubmit({
      projectId,
      integrationId,
      resourceType: 'REPOSITORY',
      externalResourceId: data.externalResourceId,
      name: data.name,
      fullName: data.fullName,
      defaultBranch: data.defaultBranch || 'main',
    });
    reset();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-lg space-y-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
              <Link2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                Map Repository to Project
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Assign version control repository to current project workspace.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4" noValidate>
          <Input
            label="Full Repository Name *"
            placeholder="organization/repository-name"
            error={errors.fullName?.message}
            {...register('fullName')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Repository Identifier *"
              placeholder="repo-id"
              error={errors.externalResourceId?.message}
              {...register('externalResourceId')}
            />

            <Input
              label="Default Branch"
              placeholder="main"
              leftIcon={<GitBranch className="h-4 w-4 text-gray-400" />}
              error={errors.defaultBranch?.message}
              {...register('defaultBranch')}
            />
          </div>

          {/* Modal Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              isLoading={isLoading}
              className="bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white shadow-md shadow-brand-500/20"
              leftIcon={<Link2 className="h-4 w-4" />}
            >
              Confirm Mapping
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
