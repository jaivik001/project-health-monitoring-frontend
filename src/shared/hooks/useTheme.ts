import { useThemeStore } from '../stores/themeStore';

export function useTheme() {
  const { theme, resolvedTheme, setTheme } = useThemeStore();

  const toggleTheme = () => {
    if (resolvedTheme === 'dark') {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  };

  return {
    theme,
    resolvedTheme,
    isDark: resolvedTheme === 'dark',
    setTheme,
    toggleTheme,
  };
}
