import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FolderKanban, Calendar, Tag, ArrowRight, Save, ShieldAlert } from 'lucide-react';
import { projectSchema, ProjectFormData } from '@/features/projects/validation';
import { CreateProjectPayload, Project } from '@/features/projects/types';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { Select } from '@/shared/components/ui/Select';
import { PROJECT_PRIORITIES, PROJECT_STATUSES, PRESET_COLORS } from '@/features/projects/constants';

export interface ProjectFormProps {
  initialData?: Project | null;
  onSubmit: (payload: CreateProjectPayload) => void;
  isLoading?: boolean;
  submitButtonText?: string;
}

export function ProjectForm({
  initialData,
  onSubmit,
  isLoading = false,
  submitButtonText = 'Save Project',
}: ProjectFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: initialData?.name || '',
      projectKey: initialData?.projectKey || '',
      description: initialData?.description || '',
      status: initialData?.status || 'PLANNING',
      priority: initialData?.priority || 'MEDIUM',
      startDate: initialData?.startDate ? initialData.startDate.split('T')[0] : '',
      endDate: initialData?.endDate ? initialData.endDate.split('T')[0] : '',
      healthWeight: initialData?.healthWeight || 100,
      color: initialData?.color || '#4F46E5',
    },
  });

  const selectedColor = watch('color') || '#4F46E5';

  const handleFormSubmit = (data: ProjectFormData) => {
    onSubmit({
      ...data,
      organizationId: initialData?.organizationId,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6" noValidate>
      {/* Section 1: Core Project Metadata */}
      <div className="space-y-4 rounded-2xl border border-gray-200/80 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-gray-800">
          <FolderKanban className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            Project Overview & Identity
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-8">
            <Input
              label="Project Name *"
              placeholder="e.g. NextGen SaaS Analytics Platform"
              error={errors.name?.message}
              {...register('name')}
            />
          </div>

          <div className="sm:col-span-4">
            <Input
              label="Project Key"
              placeholder="e.g. SAAS"
              error={errors.projectKey?.message}
              {...register('projectKey')}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
            Description
          </label>
          <textarea
            rows={3}
            placeholder="Brief description of project scope, objectives, and key deliverables..."
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs text-gray-900 shadow-2xs focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100 dark:focus:border-brand-400"
            {...register('description')}
          />
        </div>
      </div>

      {/* Section 2: Status & Priorities */}
      <div className="space-y-4 rounded-2xl border border-gray-200/80 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-gray-800">
          <Tag className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            Status, Priority & Color Identifier
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select
            label="Project Status *"
            options={PROJECT_STATUSES}
            error={errors.status?.message}
            {...register('status')}
          />

          <Select
            label="Priority *"
            options={PROJECT_PRIORITIES}
            error={errors.priority?.message}
            {...register('priority')}
          />

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              Project Theme Color
            </label>
            <div className="flex items-center gap-2">
              {PRESET_COLORS.map((c: { label: string; value: string }) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setValue('color', c.value)}
                  className={`h-7 w-7 rounded-full border-2 transition-transform ${
                    selectedColor === c.value
                      ? 'border-gray-900 scale-110 shadow-md dark:border-white'
                      : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.value }}
                  title={c.label}
                  aria-label={`Select color ${c.label}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Timeline & Health Weight */}
      <div className="space-y-4 rounded-2xl border border-gray-200/80 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-gray-800">
          <Calendar className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            Timeline Schedule & Health Weight
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="Start Date"
            type="date"
            error={errors.startDate?.message}
            {...register('startDate')}
          />

          <Input
            label="Target End Date"
            type="date"
            error={errors.endDate?.message}
            {...register('endDate')}
          />

          <Input
            label="Health Weight (1-100)"
            type="number"
            placeholder="100"
            leftIcon={<ShieldAlert className="h-4 w-4 text-gray-400" />}
            error={errors.healthWeight?.message}
            {...register('healthWeight', { valueAsNumber: true })}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-2">
        <Button
          type="submit"
          size="lg"
          isLoading={isLoading}
          className="bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white shadow-lg shadow-brand-500/25 px-8"
          rightIcon={initialData ? <Save className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
        >
          {submitButtonText}
        </Button>
      </div>
    </form>
  );
}
