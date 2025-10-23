export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1F3A8A',
        secondary: '#64748B',
        accent: '#F59E0B',
        accentSoft: '#FFE4B3',
        light: '#F5F7FB',
        muted: '#E8ECF7',
        card: '#FFFFFF',
        dark: '#0B1120',
        darkSecondary: '#111C2D',
        darkCard: '#131F3B',
        darkMuted: '#1B253B',
        darkAccent: '#38BDF8',
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 25px 55px -20px rgba(15, 23, 42, 0.28)',
      },
      backgroundImage: {
        'hero-light': 'radial-gradient(circle at top left, rgba(31, 58, 138, 0.12), transparent 55%), radial-gradient(circle at bottom right, rgba(245, 158, 11, 0.2), transparent 40%)',
        'hero-dark': 'radial-gradient(circle at top left, rgba(56, 189, 248, 0.22), transparent 55%), radial-gradient(circle at bottom right, rgba(17, 28, 45, 0.9), transparent 45%)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.75s ease-out both',
        'scale-in': 'scale-in 0.6s ease-out both',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
