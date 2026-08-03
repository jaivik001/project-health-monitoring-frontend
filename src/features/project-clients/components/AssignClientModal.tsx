import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserCheck, X } from 'lucide-react';
import { assignClientSchema, AssignClientFormData } from '@/features/project-clients/validation';
import { AssignProjectClientPayload, OrganizationClientUser } from '@/features/project-clients/types';
import { Button } from '@/shared/components/ui/Button';
import { Select } from '@/shared/components/ui/Select';
import { Input } from '@/shared/components/ui/Input';
import { CLIENT_TYPE_OPTIONS } from '@/features/project-clients/constants';

export interface AssignClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  clients: OrganizationClientUser[];
  onSubmit: (payload: AssignProjectClientPayload) => void;
  isLoading?: boolean;
}

export function AssignClientModal({
  isOpen,
  onClose,
  clients,
  onSubmit,
  isLoading = false,
}: AssignClientModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AssignClientFormData>({
    resolver: zodResolver(assignClientSchema),
    defaultValues: {
      userId: '',
      clientType: 'PRIMARY_CONTACT',
      joinedAt: new Date().toISOString().split('T')[0],
      canSubmitFeedback: true,
    },
  });

  if (!isOpen) return null;

  const handleFormSubmit = (data: AssignClientFormData) => {
    onSubmit({
      userId: Number(data.userId),
      clientType: data.clientType,
      joinedAt: data.joinedAt,
      canSubmitFeedback: data.canSubmitFeedback !== false,
    });
    reset();
  };

  const clientOptions = [
    { label: 'Select Organization Client Contact', value: '' },
    ...clients.map((c) => ({
      label: `${c.firstName} ${c.lastName} ${c.companyName ? `(${c.companyName})` : `(${c.email})`}`,
      value: String(c.id),
    })),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-lg space-y-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600 dark:bg-sky-950 dark:text-sky-400">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                Assign Client to Project
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Select an existing organization client user to connect to this workspace.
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
          {/* Client Select */}
          <Select
            label="Select Organization Client *"
            options={clientOptions}
            error={errors.userId?.message}
            {...register('userId')}
          />

          {/* Client Type Select */}
          <Select
            label="Client Contact Type *"
            options={CLIENT_TYPE_OPTIONS}
            error={errors.clientType?.message}
            {...register('clientType')}
          />

          {/* Assigned Date */}
          <Input
            label="Assigned Date *"
            type="date"
            error={errors.joinedAt?.message}
            {...register('joinedAt')}
          />

          {/* Feedback Toggle */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="assign-canSubmitFeedback"
              className="h-4 w-4 rounded-md border-gray-300 text-brand-600 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-900"
              {...register('canSubmitFeedback')}
            />
            <label htmlFor="assign-canSubmitFeedback" className="text-xs font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
              Allow Client to Submit Project Feedback & Ratings
            </label>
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
              leftIcon={<UserCheck className="h-4 w-4" />}
            >
              Assign Client
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
