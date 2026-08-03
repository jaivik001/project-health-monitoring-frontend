import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Save, Percent } from 'lucide-react';
import { updateMemberSchema, UpdateMemberFormData } from '@/features/project-members/validation';
import { ProjectMember, ProjectRoleOption, UpdateProjectMemberPayload } from '@/features/project-members/types';
import { Button } from '@/shared/components/ui/Button';
import { Select } from '@/shared/components/ui/Select';
import { Input } from '@/shared/components/ui/Input';
import { MemberAvatar } from './MemberAvatar';

export interface EditProjectMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: ProjectMember | null;
  roles: ProjectRoleOption[];
  onSubmit: (payload: UpdateProjectMemberPayload) => void;
  isLoading?: boolean;
}

export function EditProjectMemberModal({
  isOpen,
  onClose,
  member,
  roles,
  onSubmit,
  isLoading = false,
}: EditProjectMemberModalProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<UpdateMemberFormData>({
    resolver: zodResolver(updateMemberSchema),
    defaultValues: {
      projectRoleId: member?.projectRoleId || roles[0]?.id || 1,
      isActive: member?.isActive !== false,
      allocationPercentage: member?.allocationPercentage || 100,
      joinedAt: member?.joinedAt ? member.joinedAt.split('T')[0] : '',
      isBillable: member?.isBillable !== false,
    },
  });

  useEffect(() => {
    if (member) {
      setValue('projectRoleId', member.projectRoleId || roles[0]?.id || 1);
      setValue('isActive', member.isActive !== false);
      setValue('allocationPercentage', member.allocationPercentage || 100);
      setValue('joinedAt', member.joinedAt ? member.joinedAt.split('T')[0] : '');
      setValue('isBillable', member.isBillable !== false);
    }
  }, [member, roles, setValue]);

  if (!isOpen || !member) return null;

  const handleFormSubmit = (data: UpdateMemberFormData) => {
    onSubmit({
      id: member.id,
      projectRoleId: Number(data.projectRoleId),
      isActive: data.isActive,
      allocationPercentage: data.allocationPercentage,
      joinedAt: data.joinedAt,
      isBillable: data.isBillable,
    });
  };

  const fullName =
    [member.user?.firstName, member.user?.lastName].filter(Boolean).join(' ') || 'Team Member';

  const roleOptions = roles.map((r) => ({
    label: r.name,
    value: String(r.id),
  }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-lg space-y-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <MemberAvatar
              firstName={member.user?.firstName}
              lastName={member.user?.lastName}
              avatarUrl={member.user?.avatarUrl}
              size="md"
            />
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                Edit {fullName}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Update project role, allocation percentage, and active status.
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
          {/* Role Select */}
          <Select
            label="Project Role *"
            options={roleOptions}
            error={errors.projectRoleId?.message}
            {...register('projectRoleId')}
          />

          {/* Allocation & Joined Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Joined Date"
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

          {/* Status & Billable Toggles */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="edit-isActive"
                className="h-4 w-4 rounded-md border-gray-300 text-brand-600 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-900"
                {...register('isActive')}
              />
              <label htmlFor="edit-isActive" className="text-xs font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
                Active Project Member
              </label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="edit-isBillable"
                className="h-4 w-4 rounded-md border-gray-300 text-brand-600 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-900"
                {...register('isBillable')}
              />
              <label htmlFor="edit-isBillable" className="text-xs font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
                Billable Resource
              </label>
            </div>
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
              leftIcon={<Save className="h-4 w-4" />}
            >
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
