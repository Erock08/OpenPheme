import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { useT } from '../i18n/LangProvider.jsx'

// Vordefinierte Quellen-Sets — direkt als GDELT-Domain-Listen verwendbar.
export const SOURCE_PRESETS = {
  '': { include: [] },
  de: {
    include: [
      'spiegel.de',
      'zeit.de',
      'sueddeutsche.de',
      'faz.net',
      'tagesschau.de',
      'tagesspiegel.de',
    ],
  },
  international: {
    include: [
      'bbc.com',
      'reuters.com',
      'apnews.com',
      'nytimes.com',
      'theguardian.com',
      'ft.com',
    ],
  },
}

// Strikte Domain-Validierung: nur Labels aus [a-z0-9-], durch Punkte
// getrennt, max. 253 Zeichen gesamt. Verhindert, dass User Spaces,
// OR/AND oder Klammern in die GDELT-Query schmuggeln können.
const DOMAIN_REGEX = /^(?!-)[a-z0-9-]{1,63}(?<!-)(\.(?!-)[a-z0-9-]{1,63}(?<!-))+$/i

function isValidDomain(value) {
  if (!value || typeof value !== 'string') return false
  const cleaned = value.trim().toLowerCase()
  if (cleaned.length === 0 || cleaned.length > 253) return false
  // Schemen, Pfade, Spaces oder Slashes explizit ablehnen.
  if (/[\s/:?#]/.test(cleaned)) return false
  return DOMAIN_REGEX.test(cleaned)
}

/**
 * Quellenfilter — Auswahl zwischen vordefinierten Presets und freier
 * Domain-Liste mit strikter Eingabevalidierung.
 */
export default function SourceFilter({ preset, customDomains, onChange }) {
  const t = useT()
  const [adding, setAdding] = useState('')
  const [error, setError] = useState(null)

  const isCustom = preset === 'custom'

  function pickPreset(value) {
    setError(null)
    onChange({ preset: value, customDomains: [] })
  }

  function addDomain() {
    const cleaned = adding.trim().toLowerCase()
    if (!cleaned) return
    if (!isValidDomain(cleaned)) {
      setError(t.invalidDomain)
      return
    }
    if (customDomains.includes(cleaned)) {
      setAdding('')
      setError(null)
      return
    }
    onChange({ preset: 'custom', customDomains: [...customDomains, cleaned] })
    setAdding('')
    setError(null)
  }

  function removeDomain(d) {
    onChange({ preset: 'custom', customDomains: customDomains.filter((x) => x !== d) })
  }

  const options = [
    { value: '', label: t.allSources },
    { value: 'de', label: t.sourcePresetDE },
    { value: 'international', label: t.sourcePresetInt },
    { value: 'custom', label: t.sourcePresetCustom },
  ]

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="inline-flex border-[1.5px] border-ink">
        {options.map((o, i) => {
          const active = preset === o.value
          return (
            <button
              key={o.value || 'all'}
              type="button"
              onClick={() => pickPreset(o.value)}
              className={`px-3 py-2 font-mono text-[11px] tracking-[0.8px] uppercase cursor-pointer ${
                active ? 'bg-ink text-paper' : 'bg-transparent text-ink'
              } ${i < options.length - 1 ? 'border-r-[1.5px] border-ink' : ''}`}
            >
              {o.label}
            </button>
          )
        })}
      </div>

      {isCustom && (
        <div className="flex flex-wrap items-center gap-1.5">
          {customDomains.map((d) => (
            <span
              key={d}
              className="inline-flex items-center gap-1.5 px-2 py-1 border-[1.5px] border-ink bg-paper font-mono text-[11px]"
            >
              {d}
              <button
                type="button"
                onClick={() => removeDomain(d)}
                aria-label={`${d} entfernen`}
                className="bg-transparent border-0 p-0 text-muted cursor-pointer"
              >
                <X size={11} />
              </button>
            </span>
          ))}

          <form
            onSubmit={(e) => {
              e.preventDefault()
              addDomain()
            }}
            className="inline-flex items-center border-[1.5px] border-ink"
          >
            <input
              type="text"
              value={adding}
              onChange={(e) => {
                setAdding(e.target.value)
                if (error) setError(null)
              }}
              placeholder="domain.com"
              maxLength={253}
              aria-invalid={!!error}
              className={`bg-transparent border-0 outline-none px-2 py-1 font-mono text-[11px] w-[140px] ${error ? 'text-neg' : ''}`}
            />
            <button
              type="submit"
              className="bg-ink text-paper border-0 px-2 py-1 cursor-pointer"
              aria-label="Domain hinzufügen"
            >
              <Plus size={12} />
            </button>
          </form>

          {error && (
            <span className="font-mono text-[10px] tracking-[0.6px] text-neg uppercase">
              {error}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

/**
 * Wandelt Preset + Custom-Liste in das Domains-Objekt für den GDELT-Service.
 * Filtert ungültige Einträge defensiv aus (z. B. wenn localStorage manipuliert wurde).
 */
export function resolveDomains(preset, customDomains) {
  if (preset === 'custom') {
    const safe = (customDomains || []).filter(isValidDomain)
    return safe.length ? { include: safe } : undefined
  }
  if (preset && SOURCE_PRESETS[preset]?.include?.length) {
    return SOURCE_PRESETS[preset]
  }
  return undefined
}
