import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#050609',
        graphite: '#0d1117',
        panel: '#121821',
        line: 'rgba(148, 163, 184, 0.18)',
        cyan: {
          glow: '#38d5ff'
        },
        emerald: {
          glow: '#37f0a2'
        },
        amber: {
          signal: '#f5b84b'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
        display: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(56, 213, 255, 0.08), 0 24px 80px rgba(56, 213, 255, 0.12)',
        emerald: '0 18px 70px rgba(55, 240, 162, 0.1)',
        card: '0 20px 70px rgba(0, 0, 0, 0.36)'
      },
      backgroundImage: {
        'radial-cyan': 'radial-gradient(circle at 20% 10%, rgba(56, 213, 255, 0.16), transparent 34%)',
        'radial-emerald': 'radial-gradient(circle at 85% 30%, rgba(55, 240, 162, 0.13), transparent 28%)',
        'mesh-grid':
          'linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px)'
      },
      keyframes: {
        pulseLine: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.85' }
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' }
        }
      },
      animation: {
        'pulse-line': 'pulseLine 4s ease-in-out infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
