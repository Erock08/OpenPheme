import { useEffect, useRef, useState } from 'react'
import { Globe, ChevronDown } from 'lucide-react'
import { useLang } from '../i18n/LangProvider.jsx'
import { TRANSLATIONS, AVAILABLE_LANGS } from '../i18n/translations.js'

// Dropdown zur Sprachauswahl — Bauhaus-Style mit Flagge, Name und Code.
export default function LangPicker() {
  const { lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  // Klick außerhalb schließt das Dropdown.
  useEffect(() => {
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    if (open) document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  const current = TRANSLATIONS[lang] || TRANSLATIONS.en
  const langs = AVAILABLE_LANGS.map((k) => TRANSLATIONS[k])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`inline-flex items-center gap-2 px-3 py-1.5 border-[1.5px] border-ink font-mono text-[12px] font-medium tracking-[0.6px] uppercase cursor-pointer ${
          open ? 'bg-cream' : 'bg-transparent'
        }`}
      >
        <Globe size={13} strokeWidth={2} />
        <span>{current.code}</span>
        <ChevronDown size={12} strokeWidth={2} />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute top-[calc(100%+6px)] right-0 z-30 list-none m-0 p-0 min-w-[180px] border-[1.5px] border-ink bg-paper shadow-[4px_4px_0_var(--ink)]"
        >
          {langs.map((l, i) => {
            const active = l.code === current.code
            const isLast = i === langs.length - 1
            return (
              <li key={l.code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    setLang(l.code.toLowerCase())
                    setOpen(false)
                  }}
                  className={`flex w-full items-center gap-2.5 px-3.5 py-2.5 font-sans text-[14px] text-ink cursor-pointer ${
                    active ? 'bg-cream' : 'bg-transparent'
                  } ${isLast ? '' : 'border-b border-dashed border-[var(--line)]'}`}
                >
                  <span className="text-[16px] leading-none">{l.flag}</span>
                  <span className="flex-1 text-left">{l.name}</span>
                  <span className="font-mono text-[11px] text-muted tracking-[0.8px]">
                    {l.code}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
