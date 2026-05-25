/** @type {import('tailwindcss').Config} */
// Farb- und Typografie-Tokens sind als CSS-Variablen in src/index.css definiert,
// damit das Farbschema später durch einfaches Überschreiben der Variablen austauschbar bleibt.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blue: 'var(--blue)',
        'blue-ink': 'var(--blue-ink)',
        red: 'var(--red)',
        yellow: 'var(--yellow)',
        cream: 'var(--cream)',
        paper: 'var(--paper)',
        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        muted: 'var(--muted)',
        'muted-2': 'var(--muted-2)',
        pos: 'var(--pos)',
        neu: 'var(--neu)',
        neg: 'var(--neg)',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', '"Times New Roman"', 'serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderWidth: {
        1.5: '1.5px',
      },
      boxShadow: {
        bauhaus: '3px 3px 0 var(--ink)',
        'bauhaus-lg': '6px 6px 0 var(--ink)',
        'bauhaus-sm': '2px 2px 0 var(--ink)',
      },
      transitionTimingFunction: {
        bauhaus: 'cubic-bezier(.2,.7,.2,1)',
      },
      keyframes: {
        'pheme-fade': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'pheme-fade': 'pheme-fade .35s ease both',
      },
    },
  },
  plugins: [],
}
