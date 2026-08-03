import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { KeyRound, Lock } from 'lucide-react';
import { changePasswordSchema, ChangePasswordFormData } from '../validation/account.validation';
import { useChangePasswordMutation } from '../hooks/useChangePasswordMutation';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';

export function SecuritySection() {
  const changePasswordMutation = useChangePasswordMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = (data: ChangePasswordFormData) => {
    changePasswordMutation.mutate(data, {
      onSuccess: () => {
        reset();
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-100 dark:border-gray-800 pb-4">
        <h3 className="text-base font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          Security & Password Management
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Update your account password to maintain system access security
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="phm-card p-5 space-y-4">
        <div className="space-y-4 max-w-md">
          {/* Current Password */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              Current Password <span className="text-red-500">*</span>
            </label>
            <Input
              type="password"
              {...register('currentPassword')}
              placeholder="••••••••"
              error={errors.currentPassword?.message}
              className="text-xs"
            />
          </div>

          {/* New Password */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              New Password (Minimum 8 Characters) <span className="text-red-500">*</span>
            </label>
            <Input
              type="password"
              {...register('newPassword')}
              placeholder="••••••••"
              error={errors.newPassword?.message}
              className="text-xs"
            />
          </div>

          {/* Confirm Password */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              Confirm New Password <span className="text-red-500">*</span>
            </label>
            <Input
              type="password"
              {...register('confirmPassword')}
              placeholder="••••••••"
              error={errors.confirmPassword?.message}
              className="text-xs"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex justify-start">
          <Button
            type="submit"
            disabled={changePasswordMutation.isPending}
            className="gap-2 text-xs font-semibold shadow-sm"
          >
            <Lock className="h-3.5 w-3.5" />
            {changePasswordMutation.isPending ? 'Updating Password...' : 'Update Password'}
          </Button>
        </div>
      </form>
    </div>
  );
}
