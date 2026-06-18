import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050103',
          900: '#0a0204',
          800: '#120406',
        },
        blood: {
          50: '#fff1f2',
          100: '#ffe1e3',
          200: '#ffc7cb',
          300: '#ff9aa2',
          400: '#ff5c69',
          500: '#ff2238',
          600: '#e60b27',
          700: '#c00420',
          800: '#9c0a20',
          900: '#7a0c1f',
          950: '#43020c',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        'fog-drift': {
          '0%': { transform: 'translate3d(-5%, 0, 0) scale(1.1)' },
          '50%': { transform: 'translate3d(5%, -3%, 0) scale(1.25)' },
          '100%': { transform: 'translate3d(-5%, 0, 0) scale(1.1)' },
        },
        'streak': {
          '0%': { transform: 'translateX(-120%) skewX(-12deg)', opacity: '0' },
          '40%': { opacity: '0.7' },
          '100%': { transform: 'translateX(220%) skewX(-12deg)', opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        'float-y': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fog-drift': 'fog-drift 26s ease-in-out infinite',
        'streak': 'streak 9s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'float-y': 'float-y 6s ease-in-out infinite',
        'marquee': 'marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
