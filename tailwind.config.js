const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./*.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: token('canvas'),
        surface: token('surface'),
        sunk: token('sunk'),
        ink: token('ink'),
        muted: token('muted'),
        subtle: token('subtle'),
        mark: token('mark'),
        'on-mark': token('on-mark'),
        petrol: token('petrol'),
        danger: token('danger'),
        success: token('success'),
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk Variable"', '"Schibsted Fallback"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Sized from the hero column, so the longest word always fits.
        name: ['clamp(2.75rem, 17cqi, 6.25rem)', { lineHeight: '0.92', letterSpacing: '-0.045em' }],
        section: ['clamp(2.125rem, 1.6rem + 2.1vw, 3.25rem)', { lineHeight: '1.04', letterSpacing: '-0.035em' }],
        title: ['clamp(1.625rem, 1.35rem + 1vw, 2.25rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        lede: ['clamp(1.0625rem, 1rem + 0.35vw, 1.25rem)', { lineHeight: '1.55' }],
      },
    },
  },
}
