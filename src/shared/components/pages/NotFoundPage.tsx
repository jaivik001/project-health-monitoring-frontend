import { FileQuestion, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4 text-center dark:bg-gray-950">
      <div className="rounded-full bg-brand-50 p-6 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
        <FileQuestion className="h-16 w-16" />
      </div>
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
        404 - Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-base text-gray-600 dark:text-gray-400">
        Sorry, we couldn’t find the page you’re looking for. It might have been moved or deleted.
      </p>
      <div className="mt-6">
        <Link to="/">
          <Button leftIcon={<Home className="h-4 w-4" />}>Back to Home</Button>
        </Link>
      </div>
    </div>
  );
}
