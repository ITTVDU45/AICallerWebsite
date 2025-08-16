import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './styles/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#e9fbf4',
          100: '#d2f7e9',
          200: '#a6efd4',
          300: '#78e6be',
          400: '#4bddaa',
          500: '#1ed395',
          600: '#17a976',
          700: '#107f58',
          800: '#0a553a',
          900: '#052b1d'
        },
        ink: {
          900: '#0c0f14',
          800: '#121722',
          700: '#1b2230',
          600: '#2a3446',
          500: '#3b4861'
        }
      },
      borderRadius: {
        '2xl': '1.25rem'
      },
      boxShadow: {
        soft: '0 8px 30px rgba(2, 6, 23, 0.08)',
        glow: '0 0 0 4px rgba(30, 211, 149, 0.15)'
      },
      backdropBlur: {
        xs: '6px'
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #1ed395 0%, #4bddaa 35%, #78e6be 100%)',
        'hero-radial': 'radial-gradient(1200px circle at 50% -10%, rgba(30, 211, 149, .25), transparent 60%)'
      },
      animation: {
        fadeIn: 'fadeIn 500ms ease-out both',
        riseIn: 'riseIn 500ms ease-out both'
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' }
        },
        riseIn: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};

export default config;


