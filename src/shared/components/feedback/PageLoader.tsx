import { Spinner } from './Spinner';

export interface PageLoaderProps {
  message?: string;
}

export function PageLoader({ message = 'Loading content...' }: PageLoaderProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center p-8 text-center">
      <Spinner size="lg" className="text-brand-600 dark:text-brand-400" />
      <p className="mt-3 text-xs font-medium text-gray-500 dark:text-gray-400">
        {message}
      </p>
    </div>
  );
}
