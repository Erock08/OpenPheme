import { useEffect, useState } from 'react'

/**
 * Verzögert den Wert um `delay` ms — coalesced rapide Änderungen
 * (z. B. mehrere Filterklicks hintereinander) zu einer einzigen
 * Aktualisierung.
 */
export function useDebouncedValue(value, delay = 250) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}
