import { Spinner } from './Spinner';
import { cn } from '../../lib/cn';

export interface LoaderProps {
  label?: string;
  className?: string;
}

export function Loader({ label = 'Loading...', className }: LoaderProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center p-8 space-y-3', className)}>
      <Spinner size="lg" />
      {label && <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>}
    </div>
  );
}
