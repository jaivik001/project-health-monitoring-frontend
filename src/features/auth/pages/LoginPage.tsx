import { useSearchParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { AuthSplitLayout } from '../components/AuthSplitLayout';
import { LoginForm } from '../components/LoginForm';

export function LoginPage() {
  const [searchParams] = useSearchParams();
  const isExpired = searchParams.get('expired') === 'true';

  return (
    <AuthSplitLayout
      title="Welcome back"
      subtitle="Enter your credentials to access your enterprise dashboard."
    >
      {isExpired && (
        <div className="mb-6 rounded-xl bg-amber-50 p-4 border border-amber-200 text-xs font-medium text-amber-800 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-300 flex items-start gap-2.5">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <span>Your session has expired for security reasons. Please sign in again.</span>
        </div>
      )}
      <LoginForm />
    </AuthSplitLayout>
  );
}
