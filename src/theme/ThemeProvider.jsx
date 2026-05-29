import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

const STORAGE_KEY = 'openpheme.theme'
const THEMES = ['light', 'dark']

/**
 * Initiales Theme bestimmen:
 *  1. Gespeicherte Wahl im localStorage
 *  2. Sonst System-Präferenz (prefers-color-scheme)
 *  3. Fallback: light
 */
function detectInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage?.getItem(STORAGE_KEY)
  if (stored && THEMES.includes(stored)) return stored
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(detectInitialTheme)

  // Theme als data-Attribut auf <html> — die CSS-Variablen hängen daran.
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = theme
    }
  }, [theme])

  const setTheme = useCallback((next) => {
    if (!THEMES.includes(next)) return
    setThemeState(next)
    try {
      window.localStorage?.setItem(STORAGE_KEY, next)
    } catch {
      // Privater Modus o. Ä. — Theme bleibt für die Session aktiv.
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }, [theme, setTheme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider')
  return ctx
}
