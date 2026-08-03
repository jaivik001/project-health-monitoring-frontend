import { Loader } from '../feedback/Loader';

export function LoadingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
      <Loader label="Loading page..." />
    </div>
  );
}
