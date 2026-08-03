import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Send } from 'lucide-react';
import { forgotPasswordSchema, ForgotPasswordFormData } from '../validation/auth.schemas';
import { useForgotPassword } from '../api/useForgotPassword';
import { Input } from '../../../shared/components/ui/Input';
import { Button } from '../../../shared/components/ui/Button';

export function ForgotPasswordForm() {
  const { mutate: forgotPassword, isPending, isSuccess } = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = (data: ForgotPasswordFormData) => {
    forgotPassword(data);
  };

  if (isSuccess) {
    return (
      <div className="rounded-lg bg-emerald-50 p-4 border border-emerald-200 text-center dark:bg-emerald-950/40 dark:border-emerald-800 space-y-2">
        <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">
          Check your email inbox
        </p>
        <p className="text-xs text-emerald-600 dark:text-emerald-300">
          We have sent password reset instructions if an account is registered with that email address.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        label="Work Email Address"
        type="email"
        placeholder="name@company.com"
        autoComplete="email"
        leftIcon={<Mail className="h-4 w-4 text-gray-400" />}
        error={errors.email?.message}
        {...register('email')}
      />

      <Button
        type="submit"
        className="w-full mt-2"
        size="lg"
        isLoading={isPending}
        leftIcon={<Send className="h-4 w-4" />}
      >
        Send Recovery Email
      </Button>
    </form>
  );
}
