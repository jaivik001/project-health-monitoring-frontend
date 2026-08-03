/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Semantic App Theme Colors using CSS variables
        background: {
          DEFAULT: 'var(--bg-app)',
          card: 'var(--bg-card)',
          popover: 'var(--bg-popover)',
          muted: 'var(--bg-muted)',
          accent: 'var(--bg-accent)',
        },
        foreground: {
          DEFAULT: 'var(--text-main)',
          muted: 'var(--text-muted)',
          inverse: 'var(--text-inverse)',
        },
        border: {
          DEFAULT: 'var(--border-default)',
          subtle: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
        },
        // Enterprise Brand Color Scale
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
        // Project Health Status System
        health: {
          good: {
            DEFAULT: '#10b981',
            bg: 'var(--health-good-bg)',
            border: 'var(--health-good-border)',
            text: 'var(--health-good-text)',
          },
          warning: {
            DEFAULT: '#f59e0b',
            bg: 'var(--health-warning-bg)',
            border: 'var(--health-warning-border)',
            text: 'var(--health-warning-text)',
          },
          danger: {
            DEFAULT: '#ef4444',
            bg: 'var(--health-danger-bg)',
            border: 'var(--health-danger-border)',
            text: 'var(--health-danger-text)',
          },
          neutral: {
            DEFAULT: '#6b7280',
            bg: 'var(--health-neutral-bg)',
            border: 'var(--health-neutral-border)',
            text: 'var(--health-neutral-text)',
          },
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: ['Fira Code', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'card-hover': '0 12px 24px -10px rgba(0, 0, 0, 0.1)',
        'card-hover-dark': '0 12px 24px -10px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
