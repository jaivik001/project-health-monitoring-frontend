import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { KeyRound } from 'lucide-react';
import { resetPasswordSchema, ResetPasswordFormData } from '../validation/auth.schemas';
import { useResetPassword } from '../api/useResetPassword';
import { PasswordInput } from './PasswordInput';
import { Button } from '../../../shared/components/ui/Button';

export interface ResetPasswordFormProps {
  token: string;
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const { mutate: resetPassword, isPending } = useResetPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (data: ResetPasswordFormData) => {
    resetPassword({
      token,
      password: data.password,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <PasswordInput
        label="New Password"
        placeholder="••••••••"
        error={errors.password?.message}
        {...register('password')}
      />

      <PasswordInput
        label="Confirm New Password"
        placeholder="••••••••"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />

      <Button
        type="submit"
        className="w-full mt-2"
        size="lg"
        isLoading={isPending}
        leftIcon={<KeyRound className="h-4 w-4" />}
      >
        Update Password & Login
      </Button>
    </form>
  );
}
