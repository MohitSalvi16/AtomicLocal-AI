/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'surface-primary': '#0a0a0f',
        'surface-secondary': '#12121a',
        'surface-tertiary': '#1a1a2e',
        'surface-elevated': '#16213e',
        'accent': '#0ea5e9',
        'accent-dim': '#0c4a6e',
        'accent-glow': '#38bdf8',
        'border-subtle': 'rgba(255,255,255,0.06)',
        'border-active': 'rgba(14,165,233,0.3)',
        'text-primary': '#e2e8f0',
        'text-secondary': '#94a3b8',
        'text-muted': '#475569',
        'user-msg': '#0f2847',
        'assistant-msg': '#16161e',
        'glass': 'rgba(255,255,255,0.03)',
        'glass-border': 'rgba(255,255,255,0.08)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        glow: {
          '0%': { opacity: '0.4' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-sm': '0 0 15px -3px rgba(14,165,233,0.15)',
        'glow-md': '0 0 30px -5px rgba(14,165,233,0.2)',
        'glow-lg': '0 0 60px -10px rgba(14,165,233,0.25)',
        'inner-glow': 'inset 0 1px 0 0 rgba(255,255,255,0.05)',
      },
    },
  },
  plugins: [],
};
