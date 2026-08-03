import { Clock, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuthSplitLayout } from '../components/AuthSplitLayout';
import { Button } from '../../../shared/components/ui/Button';
import { ROUTES } from '../../../shared/constants/routes.constants';

export function SessionExpiredPage() {
  return (
    <AuthSplitLayout
      title="Session Expired"
      subtitle="Your security session has timed out due to inactivity."
    >
      <div className="space-y-6 text-center sm:text-left">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400 mx-auto sm:mx-0">
          <Clock className="h-8 w-8" />
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          To protect your workspace data, sessions expire automatically after a period of inactivity. Please sign back in to resume your active work.
        </p>

        <Link to={ROUTES.PUBLIC.LOGIN} className="block">
          <Button
            className="w-full bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white shadow-lg shadow-brand-500/25 active:scale-[0.99]"
            size="lg"
            leftIcon={<LogIn className="h-4 w-4" />}
          >
            Sign In Again
          </Button>
        </Link>
      </div>
    </AuthSplitLayout>
  );
}
