import { Spinner } from './Spinner';

export function SectionLoader({ message = 'Loading section...' }: { message?: string }) {
  return (
    <div className="flex h-48 w-full flex-col items-center justify-center rounded-2xl border border-gray-200/80 bg-white/50 p-6 dark:border-gray-800/80 dark:bg-gray-900/50">
      <Spinner size="md" className="text-brand-600" />
      <span className="mt-2 text-xs font-medium text-gray-500 dark:text-gray-400">{message}</span>
    </div>
  );
}
