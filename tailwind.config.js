/** @type {import('tailwindcss').Config} */
// Farb-Tokens nutzen die `--x-rgb` Tupel aus src/index.css, damit
// Alpha-Modifier (bg-ink/70, text-paper/40) korrekt funktionieren.
// Für direkte CSS/SVG-Nutzung gibt's parallel die fertigen
// `--x`-Variablen — siehe Header-Kommentar in index.css.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blue: 'rgb(var(--blue-rgb) / <alpha-value>)',
        'blue-ink': 'rgb(var(--blue-ink-rgb) / <alpha-value>)',
        red: 'rgb(var(--red-rgb) / <alpha-value>)',
        yellow: 'rgb(var(--yellow-rgb) / <alpha-value>)',
        cream: 'rgb(var(--cream-rgb) / <alpha-value>)',
        paper: 'rgb(var(--paper-rgb) / <alpha-value>)',
        page: 'rgb(var(--page-rgb) / <alpha-value>)',
        // Immer-dunkle Panels (Footer, Ticker) — flippen nicht mit dem Theme.
        panel: 'rgb(var(--panel-rgb) / <alpha-value>)',
        'panel-fg': 'rgb(var(--panel-fg-rgb) / <alpha-value>)',
        ink: 'rgb(var(--ink-rgb) / <alpha-value>)',
        'ink-2': 'rgb(var(--ink-2-rgb) / <alpha-value>)',
        muted: 'rgb(var(--muted-rgb) / <alpha-value>)',
        'muted-2': 'rgb(var(--muted-2-rgb) / <alpha-value>)',
        pos: 'rgb(var(--pos-rgb) / <alpha-value>)',
        neu: 'rgb(var(--neu-rgb) / <alpha-value>)',
        neg: 'rgb(var(--neg-rgb) / <alpha-value>)',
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
