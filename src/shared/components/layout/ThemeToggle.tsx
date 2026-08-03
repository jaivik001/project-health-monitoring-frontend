import { Sun, Moon, Laptop } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { Dropdown } from '../ui/Dropdown';
import { THEMES } from '../../constants/theme.constants';
import { ThemeMode } from '../../types/theme.types';
import { Tooltip } from '../ui/Tooltip';

export function ThemeToggle() {
  const { theme, isDark, setTheme } = useTheme();

  const themeItems = THEMES.map((t) => ({
    label: t.label,
    onClick: () => setTheme(t.value as ThemeMode),
    icon:
      t.value === 'light' ? (
        <Sun className="h-4 w-4 text-amber-500" />
      ) : t.value === 'dark' ? (
        <Moon className="h-4 w-4 text-brand-400" />
      ) : (
        <Laptop className="h-4 w-4 text-gray-400" />
      ),
    disabled: theme === t.value,
  }));

  return (
    <Dropdown
      align="right"
      items={themeItems}
      trigger={
        <div>
          <Tooltip content="Toggle Theme" position="bottom">
            <button
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200/80 bg-white/80 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800/80 dark:bg-gray-900/80 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200 transition-all select-none"
              aria-label="Theme selector"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-brand-600" />
              )}
            </button>
          </Tooltip>
        </div>
      }
    />
  );
}
