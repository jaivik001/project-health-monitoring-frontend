import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { AuthSplitLayout } from '../components/AuthSplitLayout';
import { ResetPasswordForm } from '../components/ResetPasswordForm';
import { ROUTES } from '../../../shared/constants/routes.constants';

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  return (
    <AuthSplitLayout
      title="Choose a new password"
      subtitle="Set a secure password for your Project Health Monitor workspace account."
    >
      <div className="space-y-6">
        {token ? (
          <ResetPasswordForm token={token} />
        ) : (
          <div className="rounded-xl bg-red-50 p-4 border border-red-200 text-center dark:bg-red-950/40 dark:border-red-800 space-y-2">
            <div className="flex justify-center text-red-600 dark:text-red-400">
              <AlertCircle className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-red-800 dark:text-red-200">
              Invalid or Missing Security Token
            </p>
            <p className="text-xs text-red-600 dark:text-red-300">
              This password reset link is invalid or has expired. Please request a new recovery link.
            </p>
          </div>
        )}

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
