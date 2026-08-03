import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserPlus, X, UserCheck, Percent } from 'lucide-react';
import { assignMemberSchema, AssignMemberFormData } from '@/features/project-members/validation';
import { AssignProjectMemberPayload, ProjectRoleOption, UserSummary } from '@/features/project-members/types';
import { Button } from '@/shared/components/ui/Button';
import { Select } from '@/shared/components/ui/Select';
import { Input } from '@/shared/components/ui/Input';

export interface AddProjectMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: UserSummary[];
  roles: ProjectRoleOption[];
  onSubmit: (payload: AssignProjectMemberPayload) => void;
  isLoading?: boolean;
}

export function AddProjectMemberModal({
  isOpen,
  onClose,
  users,
  roles,
  onSubmit,
  isLoading = false,
}: AddProjectMemberModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AssignMemberFormData>({
    resolver: zodResolver(assignMemberSchema),
    defaultValues: {
      userId: '',
      projectRoleId: roles[0]?.id || 1,
      joinedAt: new Date().toISOString().split('T')[0],
      allocationPercentage: 100,
      isBillable: true,
    },
  });

  if (!isOpen) return null;

  const handleFormSubmit = (data: AssignMemberFormData) => {
    onSubmit({
      userId: Number(data.userId),
      projectRoleId: Number(data.projectRoleId),
      joinedAt: data.joinedAt,
      allocationPercentage: data.allocationPercentage || 100,
      isBillable: data.isBillable !== false,
    });
    reset();
  };

  const userOptions = [
    { label: 'Select Organization User', value: '' },
    ...users.map((u) => ({
      label: `${u.firstName} ${u.lastName} (${u.email})`,
      value: String(u.id),
    })),
  ];

  const roleOptions = roles.map((r) => ({
    label: r.name,
    value: String(r.id),
  }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-lg space-y-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
              <UserPlus className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                Add Team Member
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Assign an existing organization user to this project workspace.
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
          {/* User Select */}
          <Select
            label="Select Organization User *"
            options={userOptions}
            error={errors.userId?.message}
            {...register('userId')}
          />

          {/* Role Select */}
          <Select
            label="Assign Project Role *"
            options={roleOptions}
            error={errors.projectRoleId?.message}
            {...register('projectRoleId')}
          />

          {/* Joined Date & Allocation Percentage */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Joined Date *"
              type="date"
              error={errors.joinedAt?.message}
              {...register('joinedAt')}
            />

            <Input
              label="Allocation % (1-100)"
              type="number"
              placeholder="100"
              leftIcon={<Percent className="h-4 w-4 text-gray-400" />}
              error={errors.allocationPercentage?.message}
              {...register('allocationPercentage', { valueAsNumber: true })}
            />
          </div>

          {/* Billable Toggle */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="add-isBillable"
              className="h-4 w-4 rounded-md border-gray-300 text-brand-600 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-900"
              {...register('isBillable')}
            />
            <label htmlFor="add-isBillable" className="text-xs font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
              Mark as Billable Resource
            </label>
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
              leftIcon={<UserCheck className="h-4 w-4" />}
            >
              Assign to Project
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
