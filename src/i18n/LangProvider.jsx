import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { TRANSLATIONS, AVAILABLE_LANGS, DEFAULT_LANG } from './translations.js'

const LangContext = createContext(null)

const STORAGE_KEY = 'openpheme.lang'

// Liest die Sprache aus dem localStorage, fällt sonst auf die Browser-Sprache zurück.
function detectInitialLang() {
  if (typeof window === 'undefined') return DEFAULT_LANG
  const stored = window.localStorage?.getItem(STORAGE_KEY)
  if (stored && AVAILABLE_LANGS.includes(stored)) return stored
  const browser = (navigator.language || '').slice(0, 2).toLowerCase()
  return AVAILABLE_LANGS.includes(browser) ? browser : DEFAULT_LANG
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(detectInitialLang)

  const setLang = useCallback((next) => {
    const normalized = (next || '').toLowerCase()
    if (!AVAILABLE_LANGS.includes(normalized)) return
    setLangState(normalized)
    try {
      window.localStorage?.setItem(STORAGE_KEY, normalized)
    } catch {
      // private mode etc. — Sprache bleibt für die Session aktiv, fertig.
    }
  }, [])

  // Setzt das <html lang="…">-Attribut, damit Screenreader und Browser-Tools korrekt arbeiten.
  useEffect(() => {
    if (typeof document !== 'undefined') document.documentElement.lang = lang
  }, [lang])

  const t = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG]

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

// Hauptzugriff für Komponenten — gibt das Translation-Objekt und die Setter zurück.
export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within a LangProvider')
  return ctx
}

// Kurzform, wenn nur das Wörterbuch gebraucht wird.
export function useT() {
  return useLang().t
}
