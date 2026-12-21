import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#070707',
        body: '#222230',
        muted: '#5E5E6B',
        mist: '#F5F5F5',
        line: '#E8E8EE',
        brand: { DEFAULT: '#4724b8', light: '#E9E2F5' },
        petal: { DEFAULT: '#F1E7DA', deep: '#E7D9C6', ink: '#301773', body: '#3E2D57' },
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
        pill: '0 12px 22px -8px rgba(17,17,17,0.13)',
      },
      opacity: { 85: '0.85' },
      borderRadius: {
        card: '24px',
      },
    },
  },
  plugins: [],
};
export default config;
