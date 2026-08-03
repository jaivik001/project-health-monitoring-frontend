import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4 text-center dark:bg-gray-950">
      <div className="rounded-full bg-red-50 p-6 text-red-600 dark:bg-red-950 dark:text-red-400">
        <ShieldAlert className="h-16 w-16" />
      </div>
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
        403 - Access Denied
      </h1>
      <p className="mt-2 max-w-md text-base text-gray-600 dark:text-gray-400">
        You do not have permission to access this resource. Please contact your organization administrator if you believe this is an error.
      </p>
      <div className="mt-6">
        <Link to="/dashboard">
          <Button leftIcon={<ArrowLeft className="h-4 w-4" />}>Return to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
