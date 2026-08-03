import { Outlet } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../shared/hooks/useTheme';

export function AuthLayout() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100 transition-colors overflow-hidden">
      {/* Background Ambient Glows & Grid Pattern */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Top-left blue glow */}
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl dark:bg-brand-500/20" />
        {/* Bottom-right cyan/emerald glow */}
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/15" />
        {/* Subtle dot pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-60 dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)]" />
      </div>

      {/* Top Right Floating Theme Toggle Button */}
      <div className="absolute top-4 right-4 z-50 sm:top-6 sm:right-6">
        <button
          onClick={toggleTheme}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200/80 bg-white/80 text-gray-700 shadow-md backdrop-blur-md hover:bg-gray-100 hover:scale-105 active:scale-95 dark:border-gray-800/80 dark:bg-gray-900/80 dark:text-gray-200 dark:hover:bg-gray-800 transition-all"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-brand-600" />}
        </button>
      </div>

      {/* Main Centered / Split Content Container */}
      <main className="relative z-10 flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 py-4 text-center text-xs text-gray-400 dark:text-gray-500">
        © {new Date().getFullYear()} Project Health Monitor SaaS Enterprise. All rights reserved.
      </footer>
    </div>
  );
}
