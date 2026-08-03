/**
 * Centralized Design System Tokens
 * Reusable color definitions for UI components, Recharts visualizations, and dynamic themes.
 */

export const DESIGN_TOKENS = {
  colors: {
    brand: {
      50: '#f0f7ff',
      100: '#e0effe',
      200: '#bae0fd',
      300: '#7cc8fc',
      400: '#36a9f8',
      500: '#0c8de9',
      600: '#026fc7',
      700: '#0358a1',
      800: '#074b85',
      900: '#0c3f6e',
      950: '#082849',
    },
    health: {
      good: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      neutral: '#6b7280',
    },
    chart: {
      primary: '#0c8de9',
      secondary: '#10b981',
      accent: '#f59e0b',
      muted: '#9ca3af',
      grid: '#e5e7eb',
      gridDark: '#374151',
    },
  },
  typography: {
    fontSans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontMono: 'Fira Code, Monaco, Consolas, monospace',
  },
  animationDuration: {
    fast: 150,
    normal: 200,
    slow: 300,
  },
} as const;

export type DesignTokens = typeof DESIGN_TOKENS;
