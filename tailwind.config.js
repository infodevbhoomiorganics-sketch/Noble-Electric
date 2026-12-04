/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#17283D', dark: '#0F1C2C', light: '#23364F' },
        brand: { DEFAULT: '#2866A0', dark: '#1F5280' },
        electric: { DEFAULT: '#1976D2', dark: '#1565C0', light: '#E3F0FB' },
        gold: { DEFAULT: '#D9A441', dark: '#C08F2F', light: '#F7EBD3' },
        charcoal: '#202B36',
        mist: '#F4F6F8',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'ui-sans-serif', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
