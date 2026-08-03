export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white py-4 px-6 dark:border-gray-800 dark:bg-gray-900 transition-colors">
      <div className="mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 dark:text-gray-400 gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            Project Health Monitor System Engine:{' '}
            <strong className="font-semibold text-gray-700 dark:text-gray-300">Operational</strong>
          </span>
        </div>
        <span>
          © {new Date().getFullYear()} Project Health Monitor Enterprise. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
