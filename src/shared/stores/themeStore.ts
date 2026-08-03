import { create } from 'zustand';
import { ResolvedTheme, ThemeMode, ThemeState } from '../types/theme.types';
import { STORAGE_KEYS } from '../constants/storage.constants';
import { DEFAULT_THEME } from '../constants/theme.constants';
import { storage } from '../utils/storage';

const getSystemTheme = (): ResolvedTheme =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const resolveTheme = (mode: ThemeMode): ResolvedTheme => {
  if (mode === 'system') return getSystemTheme();
  return mode;
};

export const useThemeStore = create<ThemeState>((set) => {
  const savedTheme = storage.get<ThemeMode>(STORAGE_KEYS.THEME) || DEFAULT_THEME;
  const initialResolved = resolveTheme(savedTheme);

  return {
    theme: savedTheme,
    resolvedTheme: initialResolved,
    setTheme: (newTheme: ThemeMode) => {
      storage.set(STORAGE_KEYS.THEME, newTheme);
      const resolved = resolveTheme(newTheme);
      set({ theme: newTheme, resolvedTheme: resolved });
    },
  };
});
