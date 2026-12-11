/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep blue = primary brand colour
        primary: {
          DEFAULT: '#123B7A',
          dark: '#0B2A5B',
          light: '#E8EEF9',
        },
        // Saffron = accent / calls to action
        accent: {
          DEFAULT: '#F59E0B',
          dark: '#D97706',
          light: '#FEF3C7',
        },
        // Green = success / ready
        success: {
          DEFAULT: '#15803D',
          light: '#DCFCE7',
        },
        // Red = risk / missing documents
        risk: {
          DEFAULT: '#DC2626',
          light: '#FEE2E2',
        },
        // Light grey page background
        background: '#F5F7FA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'Inter', 'sans-serif'],
      },
      minHeight: {
        touch: '44px',
      },
      minWidth: {
        touch: '44px',
      },
    },
  },
  plugins: [],
}
