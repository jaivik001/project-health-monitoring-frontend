import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { loginSchema, LoginFormData } from '../validation/auth.schemas';
import { useLogin } from '../api/useLogin';
import { Input } from '../../../shared/components/ui/Input';
import { Button } from '../../../shared/components/ui/Button';
import { PasswordInput } from './PasswordInput';
import { RememberMeCheckbox } from './RememberMeCheckbox';
import { ROUTES } from '../../../shared/constants/routes.constants';

export function LoginForm() {
  const { mutate: login, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = (data: LoginFormData) => {
    login(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Email Input */}
      <Input
        label="Work Email Address"
        type="email"
        placeholder="alex.smith@company.com"
        autoComplete="email"
        leftIcon={<Mail className="h-4 w-4 text-gray-400" />}
        error={errors.email?.message}
        {...register('email')}
      />

      {/* Password Input */}
      <PasswordInput
        label="Password"
        placeholder="••••••••"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password')}
      />

      {/* Remember Me & Forgot Password Link */}
      <div className="flex items-center justify-between pt-1">
        <RememberMeCheckbox {...register('rememberMe')} />
        <Link
          to={ROUTES.PUBLIC.FORGOT_PASSWORD}
          className="text-xs font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300 transition-colors hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      {/* Premium Submit Button */}
      <Button
        type="submit"
        className="w-full mt-3 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white shadow-lg shadow-brand-500/25 active:scale-[0.99] transition-all duration-200 font-semibold"
        size="lg"
        isLoading={isPending}
        rightIcon={<ArrowRight className="h-4 w-4" />}
      >
        Sign In to Workspace
      </Button>

      {/* Demo Account Tip Box */}
      <div className="mt-6 rounded-xl bg-gray-50/80 p-3.5 border border-gray-200/80 text-center dark:bg-gray-800/40 dark:border-gray-800">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Need help logging in? Contact your organization workspace admin.
        </p>
      </div>
    </form>
  );
}
