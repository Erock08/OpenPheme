import { useEffect, useRef } from 'react'

/**
 * Registriert globale Tastatur-Shortcuts.
 *
 *  - `/`             → on('focusSearch')
 *  - `Esc`           → on('escape')
 *  - `g` dann `h`    → on('goHome')
 *  - `g` dann `s`    → on('goStocks')
 *
 * Tastendrücke innerhalb von Eingabefeldern werden ignoriert,
 * außer `Esc` (zum Verlassen / Leeren der Suche).
 */
export function useKeyboardShortcuts(handlers = {}) {
  const chordTimer = useRef(null)
  const lastKey = useRef(null)
  const handlersRef = useRef(handlers)

  // Aktuelle Handler in Ref halten — der Listener bleibt stabil registriert.
  useEffect(() => {
    handlersRef.current = handlers
  }, [handlers])

  useEffect(() => {
    function onKey(e) {
      const target = e.target
      const inField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable

      // Esc funktioniert auch im Eingabefeld (Suche leeren / Modal schließen).
      if (e.key === 'Escape') {
        handlersRef.current.onEscape?.()
        return
      }
      // Alle anderen Shortcuts nur außerhalb von Feldern.
      if (inField) return

      // "/" fokussiert die Suche
      if (e.key === '/') {
        e.preventDefault()
        handlersRef.current.onFocusSearch?.()
        return
      }

      // Zwei-Tasten-Chord: g h, g s
      if (lastKey.current === 'g') {
        clearTimeout(chordTimer.current)
        lastKey.current = null
        if (e.key === 'h') {
          e.preventDefault()
          handlersRef.current.onGoHome?.()
          return
        }
        if (e.key === 's') {
          e.preventDefault()
          handlersRef.current.onGoStocks?.()
          return
        }
      } else if (e.key === 'g') {
        lastKey.current = 'g'
        chordTimer.current = setTimeout(() => {
          lastKey.current = null
        }, 800)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      clearTimeout(chordTimer.current)
    }
  }, [])
}
