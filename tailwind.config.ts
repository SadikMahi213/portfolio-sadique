import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 25px 80px rgba(59, 130, 246, 0.15)',
      },
      backgroundImage: {
        'glass-grid': 'radial-gradient(circle at top left, rgba(14, 165, 233, 0.18), transparent 28%), radial-gradient(circle at bottom right, rgba(168, 85, 247, 0.18), transparent 24%)',
      },
      colors: {
        surface: 'rgba(15, 23, 42, 0.68)',
      },
    },
  },
  plugins: [],
};

export default config;
