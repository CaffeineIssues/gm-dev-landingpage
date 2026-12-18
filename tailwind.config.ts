import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        body: '#222230',
        muted: '#5E5E6B',
        mist: '#F5F5F5',
        line: '#E8E8EE',
        brand: { DEFAULT: '#3C1D5B', light: '#E9E2F5' },
        petal: { DEFAULT: '#F1E7DA', deep: '#E7D9C6', ink: '#2A1745', body: '#3E2D57' },
        teal: { DEFAULT: '#0F5E57', light: '#D3EFEA' },
        rust: '#C2410C',
        night: '#0B0B0D',
      },
      fontFamily: {
        display: ['var(--font-archivo)', 'Arial', 'sans-serif'],
        sans: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 40px rgba(17,17,17,0.06)',
        pill: '0 10px 30px rgba(17,17,17,0.10)',
      },
      opacity: { 85: '0.85' },
      borderRadius: {
        card: '28px',
      },
    },
  },
  plugins: [],
};
export default config;
