import { useState } from 'react'
import { Keyboard, X } from 'lucide-react'
import { useT } from '../i18n/LangProvider.jsx'

// Kleiner Hint unten rechts, der die Tastatur-Shortcuts erklärt.
export default function ShortcutsHint() {
  const t = useT()
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 z-30">
      {open ? (
        <div className="relative w-[260px] bg-paper border-[1.5px] border-ink shadow-bauhaus p-4">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-2 right-2 bg-transparent border-0 p-1 cursor-pointer text-muted"
            aria-label="Schließen"
          >
            <X size={14} />
          </button>
          <div className="font-mono text-[11px] tracking-[1.4px] uppercase text-muted mb-3">
            shortcuts
          </div>
          <ul className="space-y-2 m-0 p-0 list-none font-mono text-[12px] text-ink">
            <Row keys={['/']} label={t.shortcutSearch} />
            <Row keys={['Esc']} label={t.shortcutEsc} />
            <Row keys={['g', 'h']} label={t.shortcutHome} />
            <Row keys={['g', 's']} label={t.shortcutStocks} />
          </ul>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-3 py-2 bg-paper border-[1.5px] border-ink shadow-bauhaus-sm cursor-pointer font-mono text-[11px] tracking-[0.8px] uppercase"
          aria-label="Tastenkürzel anzeigen"
        >
          <Keyboard size={13} />
          ?
        </button>
      )}
    </div>
  )
}

function Row({ keys, label }) {
  return (
    <li className="flex items-center justify-between gap-3">
      <span className="text-ink-2">{label}</span>
      <span className="inline-flex items-center gap-1">
        {keys.map((k, i) => (
          <kbd
            key={i}
            className="inline-block min-w-[20px] text-center px-1.5 py-0.5 border-[1.5px] border-ink bg-cream font-mono text-[10px]"
          >
            {k}
          </kbd>
        ))}
      </span>
    </li>
  )
}
