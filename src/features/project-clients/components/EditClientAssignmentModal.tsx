import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Save } from 'lucide-react';
import { updateClientSchema, UpdateClientFormData } from '@/features/project-clients/validation';
import { ProjectClient, UpdateProjectClientPayload } from '@/features/project-clients/types';
import { Button } from '@/shared/components/ui/Button';
import { Select } from '@/shared/components/ui/Select';
import { Input } from '@/shared/components/ui/Input';
import { CLIENT_TYPE_OPTIONS } from '@/features/project-clients/constants';
import { ClientAvatar } from './ClientAvatar';

export interface EditClientAssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  client: ProjectClient | null;
  onSubmit: (payload: UpdateProjectClientPayload) => void;
  isLoading?: boolean;
}

export function EditClientAssignmentModal({
  isOpen,
  onClose,
  client,
  onSubmit,
  isLoading = false,
}: EditClientAssignmentModalProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<UpdateClientFormData>({
    resolver: zodResolver(updateClientSchema),
    defaultValues: {
      clientType: client?.clientType || 'PRIMARY_CONTACT',
      isActive: client?.isActive !== false,
      canSubmitFeedback: client?.canSubmitFeedback !== false,
      joinedAt: client?.joinedAt ? client.joinedAt.split('T')[0] : '',
    },
  });

  useEffect(() => {
    if (client) {
      setValue('clientType', client.clientType || 'PRIMARY_CONTACT');
      setValue('isActive', client.isActive !== false);
      setValue('canSubmitFeedback', client.canSubmitFeedback !== false);
      setValue('joinedAt', client.joinedAt ? client.joinedAt.split('T')[0] : '');
    }
  }, [client, setValue]);

  if (!isOpen || !client) return null;

  const handleFormSubmit = (data: UpdateClientFormData) => {
    onSubmit({
      id: client.id,
      clientType: data.clientType,
      isActive: data.isActive,
      canSubmitFeedback: data.canSubmitFeedback,
      joinedAt: data.joinedAt,
    });
  };

  const fullName =
    [client.user?.firstName, client.user?.lastName].filter(Boolean).join(' ') || 'Client Contact';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-lg space-y-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <ClientAvatar
              firstName={client.user?.firstName}
              lastName={client.user?.lastName}
              avatarUrl={client.user?.avatarUrl}
              size="md"
            />
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                Edit {fullName} Assignment
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Update client contact type, assignment status, and permissions.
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
          {/* Client Type Select */}
          <Select
            label="Client Contact Type *"
            options={CLIENT_TYPE_OPTIONS}
            error={errors.clientType?.message}
            {...register('clientType')}
          />

          {/* Joined Date */}
          <Input
            label="Assigned Date"
            type="date"
            error={errors.joinedAt?.message}
            {...register('joinedAt')}
          />

          {/* Toggles */}
          <div className="flex flex-col space-y-2.5 pt-2 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="edit-isActive"
                className="h-4 w-4 rounded-md border-gray-300 text-brand-600 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-900"
                {...register('isActive')}
              />
              <label htmlFor="edit-isActive" className="text-xs font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
                Active Client Assignment Status
              </label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="edit-canSubmitFeedback"
                className="h-4 w-4 rounded-md border-gray-300 text-brand-600 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-900"
                {...register('canSubmitFeedback')}
              />
              <label htmlFor="edit-canSubmitFeedback" className="text-xs font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
                Allow Client Feedback Submission
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              isLoading={isLoading}
              className="bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-700 hover:to-sky-600 text-white shadow-md shadow-sky-500/20"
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
