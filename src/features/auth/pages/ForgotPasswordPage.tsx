import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { AuthSplitLayout } from '../components/AuthSplitLayout';
import { ForgotPasswordForm } from '../components/ForgotPasswordForm';
import { ROUTES } from '../../../shared/constants/routes.constants';

export function ForgotPasswordPage() {
  return (
    <AuthSplitLayout
      title="Reset your password"
      subtitle="Enter the work email associated with your account and we'll send a recovery link."
    >
      <div className="space-y-6">
        <ForgotPasswordForm />

        <div className="pt-2 text-center border-t border-gray-100 dark:border-gray-800">
          <Link
            to={ROUTES.PUBLIC.LOGIN}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 transition-colors hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </AuthSplitLayout>
  );
}
