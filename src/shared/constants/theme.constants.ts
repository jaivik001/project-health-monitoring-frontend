import { ThemeMode } from '../types/theme.types';

export const THEMES: { label: string; value: ThemeMode }[] = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
  { label: 'System', value: 'system' },
];

export const DEFAULT_THEME: ThemeMode = 'system';
