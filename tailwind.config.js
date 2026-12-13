/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Light-first composition: page is warm grey-green, cards are white,
        // and ink is a state surface (hover/selected), band and footer.
        page: '#E7EAE7',
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F1F3F1',
        },
        ink: {
          DEFAULT: '#0D272C',
          deep: '#001C21',
          high: '#263E42',
        },
        lime: {
          DEFAULT: '#CEF79E',
          dim: '#BCE88B',
        },
        'on-ink': '#F7F7F5',
        'on-ink-muted': '#C9D2D0',
        secondary: '#5A6868',
        muted: '#8A9694',
        hairline: {
          DEFAULT: '#D7DBD8',
          strong: '#B9C1BC',
        },
        success: {
          DEFAULT: '#1E7A4C',
          tint: '#E3F2EA',
        },
        risk: {
          DEFAULT: '#B3261E',
          tint: '#FBE9E7',
        },
        warn: {
          DEFAULT: '#8A5A12',
          tint: '#FDF1DF',
        },
      },
      fontFamily: {
        display: ['"Rethink Sans"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', '"DM Sans"', 'sans-serif'],
      },
      fontSize: {
        'display-xl': [
          'clamp(2.875rem, 7.4vw, 7.5625rem)',
          { lineHeight: '1', letterSpacing: '-0.07em' },
        ],
        'display-lg': [
          'clamp(2.375rem, 5.4vw, 4.875rem)',
          { lineHeight: '1', letterSpacing: '-0.06em' },
        ],
        'display-md': [
          'clamp(2rem, 4vw, 3.5rem)',
          { lineHeight: '1.04', letterSpacing: '-0.05em' },
        ],
        'display-sm': ['2rem', { lineHeight: '1.08', letterSpacing: '-0.05em' }],
        'title-lg': ['1.75rem', { lineHeight: '1.4', letterSpacing: '-0.05em' }],
      },
      borderRadius: {
        pill: '99px',
        card: '22px',
        field: '14px',
        panel: '30px',
        box: '24px',
        hair: '3px',
      },
      boxShadow: {
        lift: 'rgba(13, 39, 44, 0.18) 0px 12px 28px -12px',
        panel: 'rgba(13, 39, 44, 0.12) 0px 20px 44px -20px',
        'lime-ring': 'rgba(206, 247, 158, 0.24) 0px 0px 0px 6px',
      },
      transitionTimingFunction: {
        gsd: 'cubic-bezier(0.12, 0.23, 0, 0.99)',
        soft: 'cubic-bezier(0.44, 0, 0.11, 1)',
      },
      transitionDuration: {
        fast: '200ms',
        base: '300ms',
        card: '400ms',
        panel: '500ms',
        enter: '600ms',
        media: '1200ms',
        normal: '400ms',
        slow: '500ms',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        rise: {
          '0%': { transform: 'translateY(105%)' },
          '100%': { transform: 'none' },
        },
        up: {
          '0%': { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        nudge: {
          from: { transform: 'translateY(8px)' },
          to: { transform: 'none' },
        },
        zoom: {
          from: { transform: 'scale(1.2)' },
          to: { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pop: {
          '0%': { opacity: '0', transform: 'translateY(16px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        'check-pop': {
          '0%': { transform: 'scale(0.6)' },
          '60%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
        'ring-glow': {
          '0%': { boxShadow: '0 0 0 0 rgba(30, 122, 76, 0.35)' },
          '100%': { boxShadow: '0 0 0 12px rgba(30, 122, 76, 0)' },
        },
        'slide-up': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'none' },
        },
        'slide-down': {
          from: { transform: 'translateY(-100%)' },
          to: { transform: 'none' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'drawer-in': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.12, 0.23, 0, 0.99) both',
        'fade-in': 'fade-in 0.4s cubic-bezier(0.12, 0.23, 0, 0.99) both',
        rise: 'rise 700ms cubic-bezier(0.12, 0.23, 0, 0.99) both',
        up: 'up 600ms cubic-bezier(0.12, 0.23, 0, 0.99) both',
        'up-fast': 'up 300ms cubic-bezier(0.12, 0.23, 0, 0.99) both',
        nudge: 'nudge 300ms cubic-bezier(0.12, 0.23, 0, 0.99) both',
        zoom: 'zoom 1200ms cubic-bezier(0.44, 0, 0.11, 1) both',
        float: 'float 4.5s ease-in-out infinite',
        pop: 'pop 400ms cubic-bezier(0.12, 0.23, 0, 0.99) both',
        'check-pop': 'check-pop 200ms cubic-bezier(0.12, 0.23, 0, 0.99) both',
        'ring-glow': 'ring-glow 600ms cubic-bezier(0.44, 0, 0.11, 1) both',
        'slide-up': 'slide-up 300ms cubic-bezier(0.12, 0.23, 0, 0.99) both',
        'slide-down': 'slide-down 200ms cubic-bezier(0.12, 0.23, 0, 0.99) both',
        'drawer-in': 'drawer-in 350ms cubic-bezier(0.12, 0.23, 0, 0.99) both',
        marquee: 'marquee 32s linear infinite',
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
