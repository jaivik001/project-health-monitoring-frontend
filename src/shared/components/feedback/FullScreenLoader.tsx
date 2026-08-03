import { Activity } from 'lucide-react';
import { Spinner } from './Spinner';

export interface FullScreenLoaderProps {
  message?: string;
}

export function FullScreenLoader({ message = 'Loading workspace...' }: FullScreenLoaderProps) {
  return (
    <div className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center bg-gray-50/90 backdrop-blur-md dark:bg-gray-950/90 transition-colors">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-xl shadow-brand-500/30">
          <Activity className="h-8 w-8 animate-pulse" />
        </div>
        <Spinner size="lg" className="mt-2 text-brand-600" />
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {message}
        </p>
      </div>
    </div>
  );
}
