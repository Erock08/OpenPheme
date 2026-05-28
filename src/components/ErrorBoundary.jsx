import { Component } from 'react'
import { REPO_URL } from '../config.js'

/**
 * ErrorBoundary — fängt unerwartete Render-Fehler und zeigt eine
 * Bauhaus-konforme Fallback-UI mit Retry-Button.
 *
 * React unterstützt Boundaries nur als Class-Component (kein Hook-Äquivalent).
 * Die UI ist bewusst i18n-frei, weil der Provider selbst gecrasht sein könnte.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    // In Produktion könnte hier Sentry / Logrocket / etc. greifen.
    // Wir loggen nur in die Konsole, damit Open-Source-Forks frei wählen können.
    if (typeof console !== 'undefined') {
      console.error('[OpenPheme] Uncaught render error:', error, info?.componentStack)
    }
  }

  handleReset = () => {
    this.setState({ error: null })
    // Falls der Fehler State-bedingt war, ein voller Reload räumt sicher auf.
    if (typeof window !== 'undefined') {
      window.location.reload()
    }
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div className="min-h-screen bg-paper text-ink flex items-center justify-center p-7">
        <div className="max-w-[640px] text-center">
          <div className="font-mono text-[11px] tracking-[2px] uppercase text-red mb-4">
            error / render crashed
          </div>
          <h1 className="font-serif text-[56px] sm:text-[80px] leading-[0.95] tracking-[-1.5px] m-0">
            Etwas ist <em className="italic text-blue">unerwartet</em> kaputt&shy;gegangen.
          </h1>
          <p className="mt-5 text-[16px] leading-[1.55] text-ink-2 max-w-[520px] mx-auto">
            OpenPheme konnte diese Seite nicht rendern. Lade die Seite neu — wenn
            das Problem bleibt, melde es bitte als Issue auf GitHub mit den
            Schritten, die dazu geführt haben.
          </p>
          <pre className="mt-4 inline-block max-w-full overflow-auto font-mono text-[11px] text-muted p-3 border-[1.5px] border-ink bg-cream text-left">
            {String(this.state.error?.message || this.state.error)}
          </pre>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={this.handleReset}
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-ink text-paper font-mono text-[13px] font-medium tracking-[1.2px] uppercase border-[1.5px] border-ink shadow-bauhaus cursor-pointer"
            >
              Seite neu laden
            </button>
            <a
              href={`${REPO_URL}/issues/new`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] text-ink underline underline-offset-4"
            >
              Issue melden
            </a>
          </div>
        </div>
      </div>
    )
  }
}
